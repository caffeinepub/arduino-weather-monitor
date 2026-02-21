import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin } from 'lucide-react';

interface LocationDisplayProps {
  location: string;
  onLocationChange: (location: string) => void;
}

export function LocationDisplay({ location, onLocationChange }: LocationDisplayProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(location);

  const handleSave = () => {
    onLocationChange(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(location);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <div className="flex items-center gap-2">
        <Input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="h-9 bg-white/30 border-white/40 text-white placeholder:text-white/60"
          placeholder="Enter location"
        />
        <Button
          onClick={handleSave}
          size="sm"
          className="h-9 bg-white/30 hover:bg-white/40 text-white border border-white/40"
        >
          Save
        </Button>
        <Button
          onClick={handleCancel}
          variant="outline"
          size="sm"
          className="h-9 bg-white/20 hover:bg-white/30 text-white border-white/40"
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 text-white">
        <MapPin className="w-5 h-5" />
        <span className="font-medium text-lg">{location}</span>
      </div>
      <Button
        onClick={handleEdit}
        variant="outline"
        size="sm"
        className="h-9 bg-white/20 hover:bg-white/30 text-white border-white/40"
      >
        Edit
      </Button>
    </div>
  );
}
