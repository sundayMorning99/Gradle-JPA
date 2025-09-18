import { Link } from 'react-router-dom';
import { useStore } from '../stores/useStore';

const PortfolioGrid = () => {
  const {
    portfolios,
    portfolioLoading,
    portfolioSearchTerm,
    portfolioSortBy,
    setPortfolioSearchTerm,
    setPortfolioSortBy,
    editPortfolio,
    deletePortfolio,
    canEditPortfolio,
    addPortfolio
  } = useStore();

  if (portfolioLoading) {
    return <div className="text-center">Loading...</div>;
  }

return (
  <div>
    <div className="text-center mb-4">
      <h2 className="mb-3">Portfolios</h2>
      <button className="btn btn-primary" onClick={addPortfolio}>Add Portfolio</button>
    </div>

    <div className="row justify-content-center mb-3">
      <div className="col-md-6">
        <input type="text" className="form-control text-center" placeholder="Search portfolios..." value={portfolioSearchTerm} onChange={(e) => setPortfolioSearchTerm(e.target.value)}/>
      </div>
      <div className="col-md-3">
        <select className="form-select text-center" value={portfolioSortBy} onChange={(e) => setPortfolioSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="userId">Sort by User ID</option>
        </select>
      </div>
    </div>

    <div className="row justify-content-center">
      {portfolios.map(portfolio => (
        <div key={portfolio.id} className="col-md-4 mb-3 d-flex justify-content-center">
          <div className="card" style={{ width: '100%', maxWidth: '300px' }}>
            <div className="card-body text-center">
              <h5 className="card-title">{portfolio.name}</h5>
              <p className="card-text">
                <span className={`badge ${portfolio.isPublic ? 'bg-success' : 'bg-secondary'} me-2`}>
                  {portfolio.isPublic ? 'Public' : 'Private'}
                </span>
                <br />
                <small className="text-muted">User ID: {portfolio.userId}</small>
              </p>
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <Link to={`/portfolios/${portfolio.id}`} className="btn btn-outline-primary btn-sm">View</Link>
                {canEditPortfolio(portfolio) && (
                  <>
                    <button className="btn btn-outline-secondary btn-sm" onClick={() => editPortfolio(portfolio)}>Edit</button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => deletePortfolio(portfolio.id)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

export default PortfolioGrid;