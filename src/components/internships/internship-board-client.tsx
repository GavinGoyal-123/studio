'use client';

import { useState } from 'react';
import type { Internship } from '@/lib/data';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { JobCard } from '@/components/dashboard/job-card'; // Re-use JobCard for internships
import { AnimatePresence, motion } from 'framer-motion';

export default function InternshipBoardClient({ internships }: { internships: Internship[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobType, setJobType] = useState('all');
  const [location, setLocation] = useState('');

  const filteredInternships = internships.filter((internship) => {
    const matchesSearch =
      internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = jobType === 'all' || internship.type === jobType;
    const matchesLocation = location === '' || location === 'all' || internship.location === location;

    return matchesSearch && matchesType && matchesLocation;
  });

  const uniqueJobTypes = ['all', ...[...new Set(internships.map((j) => j.type))]];
  const uniqueLocations = ['all', ...[...new Set(internships.map((j) => j.location))]];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <Input
          placeholder="Search by title or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Select value={jobType} onValueChange={setJobType}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>
          <SelectContent>
            {uniqueJobTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type === 'all' ? 'All Types' : type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            {uniqueLocations.map((loc) => (
              <SelectItem key={loc} value={loc}>
                {loc === 'all' ? 'All Locations' : loc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredInternships.map((internship) => (
            <motion.div
              key={internship.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <JobCard job={internship} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
       {filteredInternships.length === 0 && (
          <div className="col-span-full text-center py-10 text-muted-foreground">
            No internships found matching your criteria.
          </div>
        )}
    </div>
  );
}
