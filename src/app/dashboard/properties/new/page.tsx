"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { PropertyForm } from "@/components/dashboard/property-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NewPropertyPage() {
  const router = useRouter();

  return (
    <div>
      <PageHeader
        title="Register a new property"
        description="Add a new listing to your portfolio with full details and media."
      >
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft /> Back
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="pt-6">
          <PropertyForm
            onDone={() => router.push("/dashboard/properties")}
          />
        </CardContent>
      </Card>
    </div>
  );
}
