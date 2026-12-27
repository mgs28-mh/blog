import Form from "next/form";
import { buttonClasses } from "@/components/ui/button";

export default function SearchForm({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <Form action="/cari" role="search" className="max-w-xl">
      <label htmlFor="q" className="block text-sm font-bold text-ink">
        Kata kunci
      </label>
      <div className="mt-2 flex gap-2">
        <input
          key={defaultValue}
          id="q"
          name="q"
          type="search"
          required
          maxLength={100}
          defaultValue={defaultValue}
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-edge bg-raised px-3 text-base text-ink"
        />
        <button type="submit" className={buttonClasses()}>
          Cari
        </button>
      </div>
    </Form>
  );
}
