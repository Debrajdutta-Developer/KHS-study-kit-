-- Security hardening for the textbook image bucket and user bootstrap.
-- Existing textbook objects remain publicly readable because the current OCR
-- workflow consumes public URLs. Do not upload private or sensitive images.

DROP POLICY IF EXISTS "Authenticated users can upload textbook images" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own textbook images" ON storage.objects;

CREATE POLICY "Users can upload textbook images to their own folder"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'app-8z3d3tngy9dt_textbook_images'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can delete textbook images from their own folder"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'app-8z3d3tngy9dt_textbook_images'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Never grant administrator status automatically to the first public signup.
-- Promote a trusted administrator manually through a controlled database
-- operation after verifying the account owner.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  extracted_username text;
BEGIN
  extracted_username := split_part(COALESCE(NEW.email, ''), '@', 1);

  INSERT INTO public.profiles (id, username, email, role)
  VALUES (
    NEW.id,
    NULLIF(extracted_username, ''),
    NEW.email,
    'user'::user_role
  );

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.is_admin(uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = uid
      AND p.role = 'admin'::public.user_role
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin(uuid) TO authenticated;
