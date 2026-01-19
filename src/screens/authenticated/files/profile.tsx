import { LeadProfileCard } from '@/src/components/files/leadProfileCard';
import { leadProfile } from '@/src/hooks/leadProfile';
import AuthenticatedLayout from '@/src/layout/authLayout';
import React from 'react';

export default function LeadProfileScreen({route}:any) {
    const {leadId} = route.params

    const { loading, leadProfileData } = leadProfile(leadId);

  return (
    <AuthenticatedLayout>
    <LeadProfileCard 
    loading={loading}
    leadProfileData={leadProfileData}
     />
     </AuthenticatedLayout>
  )
}
