-- Update handle_new_user function to sanitize display_name
-- Strips HTML/script tags and dangerous characters to prevent XSS
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  display_name_value TEXT;
BEGIN
  -- Extract display_name from metadata
  display_name_value := NEW.raw_user_meta_data ->> 'display_name';
  
  -- Sanitize: trim whitespace
  IF display_name_value IS NOT NULL THEN
    display_name_value := TRIM(display_name_value);
  END IF;
  
  -- Sanitize: remove HTML tags and dangerous characters (<>"\/')
  IF display_name_value IS NOT NULL THEN
    display_name_value := REGEXP_REPLACE(display_name_value, '[<>"''\/\\]', '', 'g');
  END IF;
  
  -- Validate length (max 100 chars)
  IF display_name_value IS NOT NULL AND LENGTH(display_name_value) > 100 THEN
    display_name_value := LEFT(display_name_value, 100);
  END IF;
  
  -- Set to NULL if empty after sanitization
  IF display_name_value = '' THEN
    display_name_value := NULL;
  END IF;
  
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (NEW.id, NEW.email, display_name_value);
  
  -- Assign default 'user' role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$function$;