'use client';

import { useState } from 'react';
import type { Alumni } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { AlumniCard } from './alumni-card';
import { AnimatePresence, motion } from 'framer-motion';

export default function AlumniNetworkClient({ alumni }: { alumni: Alumni[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlumni = alumni.filter((alum) => {
    return (
      alum.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alum.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alum.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alum.field.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <Input
          placeholder="Search by name, company, role, or field..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence>
          {filteredAlumni.map((alum) => (
            <motion.div
              key={alum.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <AlumniCard alumni={alum} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
       {filteredAlumni.length === 0 && (
          <div className="col-span-full text-center py-10 text-muted-foreground">
            No alumni found matching your search.
          </div>
        )}
    </div>
  );
}
