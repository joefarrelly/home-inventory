import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Category } from '@/types/inventory';
import { UnitType, Location, Shop } from '@/hooks/useSettings';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BackupRestoreSection } from './BackupRestoreSection';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: Category[];
  unitTypes: UnitType[];
  locations: Location[];
  shops: Shop[];
  financeEnabled: boolean;
  onAddCategory: (category: Category) => void;
  onRemoveCategory: (id: string) => void;
  onAddUnitType: (unit: UnitType) => void;
  onRemoveUnitType: (id: string) => void;
  onAddLocation: (location: Location) => void;
  onRemoveLocation: (id: string) => void;
  onAddShop: (shop: Shop) => void;
  onRemoveShop: (id: string) => void;
  onSetFinanceEnabled: (enabled: boolean) => void;
}

export function SettingsDialog({
  open,
  onOpenChange,
  categories,
  unitTypes,
  locations,
  shops,
  financeEnabled,
  onAddCategory,
  onRemoveCategory,
  onAddUnitType,
  onRemoveUnitType,
  onAddLocation,
  onRemoveLocation,
  onAddShop,
  onRemoveShop,
  onSetFinanceEnabled,
}: SettingsDialogProps) {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newUnitSingular, setNewUnitSingular] = useState('');
  const [newUnitPlural, setNewUnitPlural] = useState('');
  const [newLocationName, setNewLocationName] = useState('');
  const [newShopName, setNewShopName] = useState('');

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    const name = newCategoryName.trim();
    const exists = categories.some(c => c.name.toLowerCase() === name.toLowerCase());
    if (exists) return;
    const id = name.toLowerCase().replace(/\s+/g, '-');
    onAddCategory({ id, name });
    setNewCategoryName('');
  };

  const handleAddUnitType = () => {
    if (!newUnitSingular.trim() || !newUnitPlural.trim()) return;
    const singular = newUnitSingular.trim();
    const plural = newUnitPlural.trim();
    const exists = unitTypes.some(u =>
      u.singular.toLowerCase() === singular.toLowerCase() ||
      u.plural.toLowerCase() === plural.toLowerCase()
    );
    if (exists) return;
    const id = singular.toLowerCase().replace(/\s+/g, '-');
    onAddUnitType({ id, singular, plural });
    setNewUnitSingular('');
    setNewUnitPlural('');
  };

  const handleAddLocation = () => {
    if (!newLocationName.trim()) return;
    const name = newLocationName.trim();
    const exists = locations.some(l => l.name.toLowerCase() === name.toLowerCase());
    if (exists) return;
    const id = name.toLowerCase().replace(/\s+/g, '-');
    onAddLocation({ id, name });
    setNewLocationName('');
  };

  const handleAddShop = () => {
    if (!newShopName.trim()) return;
    const name = newShopName.trim();
    const exists = shops.some(s => s.name.toLowerCase() === name.toLowerCase());
    if (exists) return;
    const id = name.toLowerCase().replace(/\s+/g, '-');
    onAddShop({ id, name });
    setNewShopName('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="general" orientation="vertical" className="flex gap-4 mt-1">
          <TabsList className="flex flex-col h-auto w-32 shrink-0 bg-transparent gap-0.5 p-0 items-stretch">
            <TabsTrigger value="general" className="justify-start px-3 py-2 text-sm">General</TabsTrigger>
            <TabsTrigger value="categories" className="justify-start px-3 py-2 text-sm">Categories</TabsTrigger>
            <TabsTrigger value="units" className="justify-start px-3 py-2 text-sm">Units</TabsTrigger>
            <TabsTrigger value="locations" className="justify-start px-3 py-2 text-sm">Locations</TabsTrigger>
            <TabsTrigger value="shops" className="justify-start px-3 py-2 text-sm">Shops</TabsTrigger>
            <TabsTrigger value="backup" className="justify-start px-3 py-2 text-sm">Backup</TabsTrigger>
          </TabsList>

          <div className="flex-1 min-w-0">
            <TabsContent value="general" className="mt-0 space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <Label className="text-sm font-medium">Finance tracking</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">Track prices, shops, and purchase history</p>
                </div>
                <Switch checked={financeEnabled} onCheckedChange={onSetFinanceEnabled} />
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-0 space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Category name"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                />
                <Button onClick={handleAddCategory} size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <ScrollArea className="h-[220px]">
                <div className="space-y-2">
                  {[...categories].sort((a, b) => a.name.localeCompare(b.name)).map((cat) => (
                    <div key={cat.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                      <span className="text-sm">{cat.name}</span>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onRemoveCategory(cat.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="units" className="mt-0 space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Singular (e.g. Roll)"
                  value={newUnitSingular}
                  onChange={(e) => setNewUnitSingular(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddUnitType()}
                />
                <Input
                  placeholder="Plural (e.g. Rolls)"
                  value={newUnitPlural}
                  onChange={(e) => setNewUnitPlural(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddUnitType()}
                />
                <Button onClick={handleAddUnitType} size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <ScrollArea className="h-[220px]">
                <div className="space-y-2">
                  {[...unitTypes].sort((a, b) => a.singular.localeCompare(b.singular)).map((unit) => (
                    <div key={unit.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                      <span className="text-sm">{unit.singular} / {unit.plural}</span>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onRemoveUnitType(unit.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="locations" className="mt-0 space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Location name"
                  value={newLocationName}
                  onChange={(e) => setNewLocationName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddLocation()}
                />
                <Button onClick={handleAddLocation} size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <ScrollArea className="h-[220px]">
                <div className="space-y-2">
                  {[...locations].sort((a, b) => a.name.localeCompare(b.name)).map((loc) => (
                    <div key={loc.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                      <span className="text-sm">{loc.name}</span>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onRemoveLocation(loc.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="shops" className="mt-0 space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Shop name"
                  value={newShopName}
                  onChange={(e) => setNewShopName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddShop()}
                />
                <Button onClick={handleAddShop} size="icon">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <ScrollArea className="h-[220px]">
                <div className="space-y-2">
                  {[...shops].sort((a, b) => a.name.localeCompare(b.name)).map((shop) => (
                    <div key={shop.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/50">
                      <span className="text-sm">{shop.name}</span>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onRemoveShop(shop.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="backup" className="mt-0">
              <BackupRestoreSection />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
