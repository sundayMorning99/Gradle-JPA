import { useStore } from '../stores/useStore';

const EtfModal = () => {
  const {
    showEtfModal,
    setShowEtfModal,
    editingEtf,
    etfFormData,
    setEtfFormData,
    submitEtf
  } = useStore();

  if (!showEtfModal) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editingEtf ? 'Edit ETF' : 'Add New ETF'}
              </h5>
              <button type="button" className="btn-close" onClick={() => setShowEtfModal(false)}></button>
            </div>
            <form onSubmit={submitEtf}>
              <div className="modal-body">
                <div className="container-fluid">
                  <div className="row justify-content-center">
                    <div className="col-12">
                      <div className="mb-3">
                        <label htmlFor="ticker" className="form-label">Ticker</label>
                        <input id="ticker" type="text" className="form-control text-center" value={etfFormData.ticker} onChange={(e) => setEtfFormData({...etfFormData, ticker: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">Description</label>
                        <input id="description" type="text" className="form-control text-center" value={etfFormData.description} onChange={(e) => setEtfFormData({...etfFormData, description: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="assetClass" className="form-label">Asset Class</label>
                        <input id="assetClass" type="text" className="form-control text-center" value={etfFormData.assetClass} onChange={(e) => setEtfFormData({...etfFormData, assetClass: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="expenseRatio" className="form-label">Expense Ratio</label>
                        <input id="expenseRatio" type="number" step="0.001" min="0" className="form-control text-center" value={etfFormData.expenseRatio} onChange={(e) => setEtfFormData({...etfFormData, expenseRatio: e.target.value})} required />
                      </div>
                      <div className="mb-3 d-flex justify-content-center">
                        <div className="form-check">
                          <input type="checkbox" className="form-check-input" id="isPublic" checked={etfFormData.isPublic} onChange={(e) => setEtfFormData({...etfFormData, isPublic: e.target.checked})}/>
                          <label className="form-check-label" htmlFor="isPublic">Make Public</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer justify-content-center">
                <button type="button" className="btn btn-secondary" onClick={() => setShowEtfModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingEtf ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
};

export default EtfModal;