import React from 'react';
import {
  Sun, Moon, Utensils, Coffee, Briefcase, Code, Dumbbell,
  Flame, Heart, Book, Calendar, MapPin, Droplet,
} from 'lucide-react';

/**
 * Resolves an icon name string (used in schedule data) to a Lucide component.
 * Keeps schedule data plain JSON-friendly while still rendering icons.
 */
const ICON_MAP = {
  sun: Sun,
  moon: Moon,
  utensils: Utensils,
  coffee: Coffee,
  briefcase: Briefcase,
  code: Code,
  dumbbell: Dumbbell,
  flame: Flame,
  heart: Heart,
  book: Book,
  calendar: Calendar,
  'map-pin': MapPin,
  shower: Droplet,
};

export const ActivityIcon = ({ name, size = 16, className = '' }) => {
  const IconComponent = ICON_MAP[name] || Heart;
  return (
    <IconComponent
      size={size}
      strokeWidth={1.75}
      className={className}
    />
  );
};
