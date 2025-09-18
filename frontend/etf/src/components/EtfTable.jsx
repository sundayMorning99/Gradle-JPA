import { useStore } from '../stores/useStore';

const EtfTable = () => {
  const {
    etfs,
    etfLoading,
    etfSearchTerm,
    etfSortBy,
    setEtfSearchTerm,
    setEtfSortBy,
    editEtf,
    deleteEtf,
    canEditEtf,
    addEtf
  } = useStore();

  if (etfLoading) {
    return <div className="text-center">Loading...</div>;
  }

return (
  <div>
    <div className="text-center mb-4">
      <h2 className="mb-3">ETFs</h2>
      <button className="btn btn-primary" onClick={addEtf}>Add ETF</button>
    </div>

    <div className="row justify-content-center mb-3">
      <div className="col-md-6">
        <input type="text" className="form-control text-center" placeholder="Search ETFs..." value={etfSearchTerm} onChange={(e) => setEtfSearchTerm(e.target.value)}/>
      </div>
      <div className="col-md-3">
        <select className="form-select text-center" value={etfSortBy} onChange={(e) => setEtfSortBy(e.target.value)}>
          <option value="ticker">Sort by Ticker</option>
          <option value="assetClass">Sort by Asset Class</option>
        </select>
      </div>
    </div>

    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr className="text-center">
            <th>Ticker</th>
            <th>Description</th>
            <th>Asset Class</th>
            <th>Expense Ratio</th>
            <th>Visibility</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {etfs.map(etf => (
            <tr key={etf.id} className="text-center">
              <td><strong>{etf.ticker}</strong></td>
              <td>{etf.description}</td>
              <td>{etf.assetClass}</td>
              <td>{(etf.expenseRatio * 100).toFixed(2)}%</td>
              <td>
                <span className={`badge ${etf.isPublic ? 'bg-success' : 'bg-secondary'}`}>
                  {etf.isPublic ? 'Public' : 'Private'}
                </span>
              </td>
              <td>
                {canEditEtf(etf) && (
                  <div className="d-flex justify-content-center gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => editEtf(etf)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteEtf(etf.id)}>Delete</button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
};

export default EtfTable;