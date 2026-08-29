import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, Loader2, Mail, CheckCircle2, RefreshCw } from 'lucide-react';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import NoIndex from '@/components/SEO/NoIndex';

const passwordSchema = z.string()
  .min(8, { message: "Password must be at least 8 characters" })
  .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
  .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
  .regex(/[0-9]/, { message: "Password must contain at least one number" })
  .regex(/[^A-Za-z0-9]/, { message: "Password must contain at least one special character" });

const authSchema = z.object({
  email: z.string().trim().email({ message: "Please enter a valid email address" }),
  password: passwordSchema,
  displayName: z.string().trim().max(100, { message: "Name must be less than 100 characters" }).optional()
});

const loginSchema = z.object({
  email: z.string().trim().email({ message: "Please enter a valid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; displayName?: string }>({});
  const [showVerificationSent, setShowVerificationSent] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [searchParams] = useSearchParams();
  
  const { toast } = useToast();
  const { user, session } = useAuth();
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  // Handle email confirmation from URL
  useEffect(() => {
    const handleEmailConfirmation = async () => {
      const token_hash = searchParams.get('token_hash');
      const type = searchParams.get('type');
      
      if (token_hash && type === 'email') {
        const { error } = await supabase.auth.verifyOtp({
          token_hash,
          type: 'email'
        });
        
        if (error) {
          toast({
            title: "Verification Failed",
            description: "The verification link is invalid or has expired. Please try signing up again.",
            variant: "destructive"
          });
        } else {
          toast({
            title: "Email Verified!",
            description: "Your email has been verified. Welcome to LekhoPro!"
          });
          navigate('/');
        }
      }
    };
    
    handleEmailConfirmation();
  }, [searchParams, navigate, toast]);

  useEffect(() => {
    if (user && session) {
      navigate('/');
    }
  }, [user, session, navigate]);

  const getPasswordStrength = (pwd: string) => {
    const checks = {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[^A-Za-z0-9]/.test(pwd),
    };
    const passed = Object.values(checks).filter(Boolean).length;
    return { checks, passed };
  };

  const validateForm = () => {
    try {
      const schema = isLogin ? loginSchema : authSchema;
      schema.parse({ email, password, displayName: isLogin ? undefined : displayName });
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: { email?: string; password?: string; displayName?: string } = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof typeof fieldErrors] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const passwordStrength = getPasswordStrength(password);

  const handleResendVerification = async () => {
    if (!registeredEmail) return;
    
    setIsResending(true);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: registeredEmail,
        options: {
          emailRedirectTo: `${window.location.origin}/auth`
        }
      });
      
      if (error) {
        toast({
          title: "Failed to Resend",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Email Sent!",
          description: "A new verification email has been sent to your inbox."
        });
      }
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          let message = error.message;
          if (error.message.includes('Invalid login credentials')) {
            message = 'Invalid email or password. Please try again.';
          } else if (error.message.includes('Email not confirmed')) {
            message = 'Please verify your email before logging in. Check your inbox for the verification link.';
          }
          toast({
            title: "Login Failed",
            description: message,
            variant: "destructive"
          });
        } else {
          toast({
            title: "Welcome back!",
            description: "You have successfully logged in."
          });
        }
      } else {
        const { error } = await signUp(email, password, displayName);
        if (error) {
          let message = error.message;
          if (error.message.includes('User already registered')) {
            message = 'An account with this email already exists. Please login instead.';
          }
          toast({
            title: "Sign Up Failed",
            description: message,
            variant: "destructive"
          });
        } else {
          // Show verification email sent screen
          setRegisteredEmail(email);
          setShowVerificationSent(true);
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Verification email sent screen
  if (showVerificationSent) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Mail className="h-10 w-10 text-primary" />
                </div>
              </div>
              <CardTitle className="text-2xl">Check Your Email</CardTitle>
              <CardDescription className="text-base mt-2">
                We've sent a verification link to
              </CardDescription>
              <p className="font-medium text-foreground mt-1">{registeredEmail}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Click the link in the email to verify your account and complete registration.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    The verification link will expire in 24 hours.
                  </p>
                </div>
              </div>
              
              <div className="text-center space-y-3">
                <p className="text-sm text-muted-foreground">
                  Didn't receive the email? Check your spam folder or
                </p>
                <Button
                  variant="outline"
                  onClick={handleResendVerification}
                  disabled={isResending}
                  className="w-full"
                >
                  {isResending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Resend Verification Email
                    </>
                  )}
                </Button>
              </div>
              
              <div className="text-center pt-4 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setShowVerificationSent(false);
                    setIsLogin(true);
                    setEmail('');
                    setPassword('');
                    setDisplayName('');
                  }}
                  className="text-sm text-primary hover:underline"
                >
                  Back to Sign In
                </button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NoIndex title="Sign in | WriteBD" />
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </CardTitle>
            <CardDescription>
              {isLogin 
                ? 'Sign in to access your LekhoPro account' 
                : 'Join LekhoPro to track your writing progress'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              className="w-full mb-4"
              disabled={isSubmitting}
              onClick={async () => {
                setIsSubmitting(true);
                try {
                  const result = await lovable.auth.signInWithOAuth('google', {
                    redirect_uri: window.location.origin,
                  });
                  if (result.error) {
                    toast({
                      title: 'Google Sign-In Failed',
                      description: result.error.message || 'Please try again.',
                      variant: 'destructive',
                    });
                    setIsSubmitting(false);
                    return;
                  }
                  if (result.redirected) return;
                } catch (err) {
                  toast({
                    title: 'Error',
                    description: 'Unable to sign in with Google.',
                    variant: 'destructive',
                  });
                  setIsSubmitting(false);
                }
              }}
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.45-1.68 4.25-5.5 4.25-3.31 0-6.01-2.74-6.01-6.13S8.69 6.09 12 6.09c1.88 0 3.14.8 3.86 1.49l2.63-2.53C16.85 3.55 14.63 2.6 12 2.6 6.87 2.6 2.73 6.74 2.73 12S6.87 21.4 12 21.4c6.94 0 9.15-4.87 9.15-7.36 0-.5-.05-.88-.12-1.24H12z"/>
              </svg>
              Continue with Google
            </Button>
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="displayName">Name (Optional)</Label>
                  <Input
                    id="displayName"
                    type="text"
                    placeholder="Your name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    disabled={isSubmitting}
                  />
                  {errors.displayName && (
                    <p className="text-sm text-destructive">{errors.displayName}</p>
                  )}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isSubmitting}
                />
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}
                {!isLogin && password && (
                  <div className="space-y-2 text-xs">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            i <= passwordStrength.passed
                              ? passwordStrength.passed <= 2
                                ? 'bg-destructive'
                                : passwordStrength.passed <= 4
                                ? 'bg-yellow-500'
                                : 'bg-green-500'
                              : 'bg-muted'
                          }`}
                        />
                      ))}
                    </div>
                    <ul className="space-y-0.5 text-muted-foreground">
                      <li className={passwordStrength.checks.length ? 'text-green-600' : ''}>
                        {passwordStrength.checks.length ? '✓' : '○'} At least 8 characters
                      </li>
                      <li className={passwordStrength.checks.uppercase ? 'text-green-600' : ''}>
                        {passwordStrength.checks.uppercase ? '✓' : '○'} One uppercase letter
                      </li>
                      <li className={passwordStrength.checks.lowercase ? 'text-green-600' : ''}>
                        {passwordStrength.checks.lowercase ? '✓' : '○'} One lowercase letter
                      </li>
                      <li className={passwordStrength.checks.number ? 'text-green-600' : ''}>
                        {passwordStrength.checks.number ? '✓' : '○'} One number
                      </li>
                      <li className={passwordStrength.checks.special ? 'text-green-600' : ''}>
                        {passwordStrength.checks.special ? '✓' : '○'} One special character
                      </li>
                    </ul>
                  </div>
                )}
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isLogin ? 'Signing in...' : 'Creating account...'}
                  </>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </Button>
            </form>
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrors({});
                }}
                className="text-sm text-primary hover:underline"
              >
                {isLogin 
                  ? "Don't have an account? Sign up" 
                  : 'Already have an account? Sign in'}
              </button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
