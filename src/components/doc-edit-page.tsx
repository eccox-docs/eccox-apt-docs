import { FilePenLine } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface EditPageProps {
  url: string;
}

export function EditPage({ url }: EditPageProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" asChild>
            <Link
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Editar esta página no GitHub"
            >
              <FilePenLine className="h-4 w-4 text-muted-foreground" />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Editar esta página</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}