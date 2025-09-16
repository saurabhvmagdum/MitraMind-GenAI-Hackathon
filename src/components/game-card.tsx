import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface GameCardProps {
  id: string;
  title: string;
  description: string;
  href: string;
}

export function GameCard({ id, title, description, href }: GameCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === id);

  return (
    <Link href={href}>
      <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="font-headline">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {placeholder && (
            <AspectRatio ratio={16 / 9}>
              <Image
                src={placeholder.imageUrl}
                alt={placeholder.description}
                data-ai-hint={placeholder.imageHint}
                fill
                className="rounded-md object-cover"
              />
            </AspectRatio>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
