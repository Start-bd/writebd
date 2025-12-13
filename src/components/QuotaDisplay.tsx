import { useQuota } from "@/hooks/useQuota";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Zap, Clock, AlertTriangle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

interface QuotaDisplayProps {
  isBangla?: boolean;
  compact?: boolean;
  onQuotaExceeded?: () => void;
}

export function QuotaDisplay({ isBangla = false, compact = false, onQuotaExceeded }: QuotaDisplayProps) {
  const { used, limit, remaining, resetsInHours, loading } = useQuota();

  const percentage = (used / limit) * 100;
  const isLow = remaining <= 3 && remaining > 0;
  const isExceeded = remaining === 0;

  if (loading) {
    return (
      <div className={`rounded-lg border border-border bg-card p-3 ${compact ? "" : "p-4"}`}>
        <div className="animate-pulse flex items-center gap-2">
          <div className="h-4 w-4 bg-muted rounded" />
          <div className="h-4 w-24 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (isExceeded) {
    onQuotaExceeded?.();
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-destructive">
              {isBangla ? "দৈনিক সীমা শেষ" : "Daily Limit Reached"}
            </h4>
            <p className="text-sm text-muted-foreground mt-1">
              {isBangla
                ? `আজ আপনার ${limit}টি ফ্রি জেনারেশন শেষ হয়েছে।`
                : `You've used all ${limit} free generations today.`}
            </p>
            <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>
                {isBangla
                  ? `${resetsInHours} ঘণ্টায় রিসেট হবে`
                  : `Resets in ${resetsInHours} hours`}
              </span>
            </div>
            <Button asChild className="mt-3 w-full" size="sm">
              <Link to="/pricing">
                <Sparkles className="w-4 h-4 mr-2" />
                {isBangla ? "আনলিমিটেড পেতে আপগ্রেড করুন" : "Upgrade for Unlimited"}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <Zap className={`w-4 h-4 ${isLow ? "text-amber-500" : "text-primary"}`} />
        <span className={isLow ? "text-amber-500" : "text-muted-foreground"}>
          {remaining}/{limit} {isBangla ? "বাকি" : "left"}
        </span>
      </div>
    );
  }

  return (
    <div className={`rounded-lg border bg-card p-4 ${isLow ? "border-amber-500/50" : "border-border"}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Zap className={`w-4 h-4 ${isLow ? "text-amber-500" : "text-primary"}`} />
          <span className="text-sm font-medium">
            {isBangla ? "দৈনিক কোটা" : "Daily Quota"}
          </span>
        </div>
        <span className={`text-sm font-semibold ${isLow ? "text-amber-500" : "text-foreground"}`}>
          {remaining}/{limit} {isBangla ? "বাকি" : "remaining"}
        </span>
      </div>
      <Progress value={percentage} className={`h-2 ${isLow ? "[&>div]:bg-amber-500" : ""}`} />
      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
        <span>
          {used} {isBangla ? "ব্যবহৃত" : "used today"}
        </span>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>
            {isBangla ? `${resetsInHours} ঘণ্টায় রিসেট` : `Resets in ${resetsInHours}h`}
          </span>
        </div>
      </div>
      {isLow && (
        <Button asChild variant="outline" className="mt-3 w-full" size="sm">
          <Link to="/pricing">
            <Sparkles className="w-4 h-4 mr-2" />
            {isBangla ? "আরও জেনারেশন পেতে আপগ্রেড করুন" : "Upgrade for more generations"}
          </Link>
        </Button>
      )}
    </div>
  );
}
