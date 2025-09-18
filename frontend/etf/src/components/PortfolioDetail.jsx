import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../stores/useStore';

const PortfolioDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    currentPortfolio,
    portfolioEtfs,
    portfolioLoading,
    showAddEtfModal,
    setShowAddEtfModal,
    fetchPortfolioDetail,
    addEtfToPortfolio,
    removeEtfFromPortfolio,
    canManagePortfolio,
    getAvailableEtfsToAdd
  } = useStore();

  useEffect(() => {
    fetchPortfolioDetail(id, navigate);
  }, [id, fetchPortfolioDetail, navigate]);

  if (portfolioLoading) {
    return <div className="text-center">Loading...</div>;
  }

  if (!currentPortfolio) {
    return <div className="text-center">Portfolio not found</div>;
  }

  return (
    <div>
      <div className="d-flex justify-content-center align-items-center mb-4">
        <div className="text-center mb-4">
          <h2 className="mb-2">{currentPortfolio.name}</h2>
          <div className="mb-3">
            <span className={`badge ${currentPortfolio.isPublic ? 'bg-success' : 'bg-secondary'} me-2`}>
              {currentPortfolio.isPublic ? 'Public' : 'Private'}
            </span>
            <span className="text-muted">User ID: {currentPortfolio.userId}</span>
          </div>
          <div className="d-flex justify-content-center gap-2">
            {canManagePortfolio() && (
              <button className="btn btn-primary" onClick={() => setShowAddEtfModal(true)}>Add ETF</button>
            )}
            <Link to="/portfolios" className="btn btn-outline-secondary">Back to Portfolios</Link>
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <h4>ETFs in Portfolio ({portfolioEtfs.length})</h4>
      </div>

      {portfolioEtfs.length === 0 ? (
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="alert alert-info text-center">
              No ETFs in this portfolio yet.
            </div>
          </div>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr className="text-center">
                <th>Ticker</th>
                <th>Description</th>
                <th>Asset Class</th>
                <th>Expense Ratio</th>
                {canManagePortfolio() && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {portfolioEtfs.map(etf => (
                <tr key={etf.id} className="text-center">
                  <td><strong>{etf.ticker}</strong></td>
                  <td>{etf.description}</td>
                  <td>{etf.assetClass}</td>
                  <td>{(etf.expenseRatio * 100).toFixed(2)}%</td>
                  {canManagePortfolio() && (
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => removeEtfFromPortfolio(id, etf.id)}>Remove</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAddEtfModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header text-center">
                <h5 className="modal-title w-100">Add ETF to Portfolio</h5>
                <button type="button" className="btn-close" onClick={() => setShowAddEtfModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr className="text-center">
                        <th>Ticker</th>
                        <th>Description</th>
                        <th>Asset Class</th>
                        <th>Expense Ratio</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getAvailableEtfsToAdd().map(etf => (
                        <tr key={etf.id} className="text-center">
                          <td><strong>{etf.ticker}</strong></td>
                          <td>{etf.description}</td>
                          <td>{etf.assetClass}</td>
                          <td>{(etf.expenseRatio * 100).toFixed(2)}%</td>
                          <td>
                            <button className="btn btn-sm btn-primary" onClick={() => addEtfToPortfolio(id, etf.id)}>Add</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {getAvailableEtfsToAdd().length === 0 && (
                  <div className="text-center text-muted">No more ETFs available to add.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {showAddEtfModal && <div className="modal-backdrop show"></div>}
    </div>
  );
};

export default PortfolioDetail;