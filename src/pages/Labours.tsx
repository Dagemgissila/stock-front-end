import { useState } from "react";
import { Link } from "react-router-dom";
import { PublicHeader } from "@/components/PublicHeader";
import { useLabour } from "@/context/LabourContext";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Clock, Phone } from "lucide-react";

export default function Labours() {
  const { labours } = useLabour();
  const [showAll, setShowAll] = useState(false);

  const displayedLabours = showAll ? labours : labours.slice(0, 6);

  return (
    <div className="min-h-screen">
      <PublicHeader />

      <div className="container py-12">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse Skilled Labour</h1>
          <p className="text-muted-foreground text-base md:text-lg">
            Find the right professional for your project
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedLabours.map((labour, index) => (
            <Card
              key={labour.id}
              className="overflow-hidden transition-all hover:shadow-xl animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={labour.image}
                  alt={labour.full_name}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-semibold">{labour.full_name}</h3>
                    <p className="text-muted-foreground">{labour.profession}</p>
                  </div>
                  {/* <Badge variant={labour.available ? "default" : "secondary"}>
                    {labour.available ? "Available" : "Busy"}
                  </Badge> */}
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-medium">{labour.phone_number}</span>
                  </div>

                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(() => {
                    let skills = [];

                    try {
                      // Parse only when string
                      skills = typeof labour.skills === "string"
                        ? JSON.parse(labour.skills)
                        : labour.skills || [];
                    } catch {
                      skills = [];
                    }

                    return skills.map((item: any, index: number) => (
                      <Badge key={index} variant="outline" className="text-xs whitespace-nowrap">
                        {item.skill}
                      </Badge>
                    ));
                  })()}
                </div>

              </CardContent>
              {/* <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link to={`/labours/${labour.id}`}>View Details</Link>
                </Button>
              </CardFooter> */}
            </Card>
          ))}
        </div>

        {labours.length > 6 && (
          <div className="mt-12 text-center">
            <Button
              onClick={() => setShowAll(!showAll)}
              size="lg"
              variant="outline"
            >
              {showAll ? "Show Less" : `View More (${labours.length - 6} more)`}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
