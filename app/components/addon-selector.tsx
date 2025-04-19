import { Checkbox } from "@/components/ui/checkbox"

interface Addon {
  id: string
  name: string
  price: string
}

interface AddonSelectorProps {
  addons: Addon[]
  selectedAddons: string[]
  toggleAddon: (id: string) => void
}

export function AddonSelector({ addons, selectedAddons, toggleAddon }: AddonSelectorProps) {
  return (
    <div className="bg-white border border-red-200 rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-xl font-extrabold text-red-800 mb-4">Additional Services</h3>
      <p className="text-black font-medium mb-4">Select any additional services you would like to add:</p>
      <div className="space-y-4">
        {addons.map((addon) => (
          <div key={addon.id} className="flex items-center space-x-3 border-b border-gray-100 pb-3">
            <Checkbox
              id={`addon-${addon.id}`}
              checked={selectedAddons.includes(addon.id)}
              onCheckedChange={() => toggleAddon(addon.id)}
              className="border-red-400"
            />
            <div className="flex justify-between w-full">
              <label htmlFor={`addon-${addon.id}`} className="text-base font-bold text-black cursor-pointer">
                {addon.name}
              </label>
              <span className="font-extrabold text-red-800">{addon.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
