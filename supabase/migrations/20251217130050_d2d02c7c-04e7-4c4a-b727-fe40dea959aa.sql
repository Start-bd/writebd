-- Update handle_new_user function with display_name validation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  display_name_value TEXT;
BEGIN
  -- Extract and validate display_name
  display_name_value := TRIM(NEW.raw_user_meta_data ->> 'display_name');
  
  -- Validate length (max 100 chars)
  IF display_name_value IS NOT NULL AND LENGTH(display_name_value) > 100 THEN
    display_name_value := LEFT(display_name_value, 100);
  END IF;
  
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (NEW.id, NEW.email, display_name_value);
  
  -- Assign default 'user' role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$$;