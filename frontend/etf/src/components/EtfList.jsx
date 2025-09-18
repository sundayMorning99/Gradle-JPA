import { useEffect } from 'react';
import { useStore } from '../stores/useStore';
import EtfTable from './EtfTable';
import EtfModal from './EtfModal';

const EtfList = () => {
  const { 
    etfSearchTerm, 
    etfSortBy, 
    fetchEtfs 
  } = useStore();

  useEffect(() => {
    fetchEtfs();
  }, [etfSearchTerm, etfSortBy, fetchEtfs]);

  return (
    <div>
      <EtfTable />
      <EtfModal />
    </div>
  );
};

export default EtfList;

