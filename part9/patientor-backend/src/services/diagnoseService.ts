import { Diagnosis } from '../types';

const diagnoses: Diagnosis[] = [
  { code: 'M24.2', name: 'Disorder of ligament', latin: 'Murbus' },
  { code: 'M51.2', name: 'Other specified intervertebral disc displacement', latin: 'Murbus' },
  { code: 'S03.5', name: 'Sprain and strain of joints and ligaments of other and unspecified parts of head', latin: 'Murbus' }
];

const getEntries = (): Diagnosis[] => {
  return diagnoses;
};

export default { getEntries };