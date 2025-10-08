
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

type PermissionItemProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  required?: boolean;
};

const PermissionItem = ({
  title,
  description,
  icon,
  className,
  required = false,
}: PermissionItemProps) => {
  const [granted, setGranted] = useState(false);

  const togglePermission = () => {
    const newState = !granted;
    setGranted(newState);
    
    if (newState) {
      toast.success(`${title} access granted`);
    } else {
      toast.info(`${title} access revoked`);
    }
  };

  return (
    <div
      className={cn(
        "flex items-start p-4 gap-4 rounded-lg border",
        granted ? "bg-muted/50" : "bg-background",
        className
      )}
    >
      <div className="flex-shrink-0 mt-1 text-trustPurple">
        {icon}
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-medium">
            {title}
            {required && <span className="text-trustRed ml-1">*</span>}
          </h3>
          <Switch checked={granted} onCheckedChange={togglePermission} />
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

export default PermissionItem;
