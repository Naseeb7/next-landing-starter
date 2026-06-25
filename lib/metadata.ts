import { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

interface MetadataProps {
  title: string;
  description?: string;
}

export function createMetadata({
  title,
  description,
}: MetadataProps): Metadata {
  return {
    title,
    description: description ?? SITE_CONFIG.description,
  };
}
