import { useEffect } from 'react';
import { useStore } from '../stores/useStore';
import PortfolioGrid from './PortfolioGrid';
import PortfolioModal from './PortfolioModal';

const PortfolioList = () => {
  const {
    portfolioSearchTerm,
    portfolioSortBy,
    fetchPortfolios
  } = useStore();

  useEffect(() => {
    fetchPortfolios();
  }, [portfolioSearchTerm, portfolioSortBy, fetchPortfolios]);

  return (
    <div>
      <PortfolioGrid />
      <PortfolioModal />
    </div>
  );
};

export default PortfolioList;