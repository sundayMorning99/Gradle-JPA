import { useStore } from '../stores/useStore';

const PortfolioModal = () => {
  const {
    showPortfolioModal,
    setShowPortfolioModal,
    editingPortfolio,
    portfolioFormData,
    setPortfolioFormData,
    submitPortfolio
  } = useStore();

  if (!showPortfolioModal) return null;

  return (
    <>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editingPortfolio ? 'Edit Portfolio' : 'Add New Portfolio'}
              </h5>
              <button type="button" className="btn-close" onClick={() => setShowPortfolioModal(false)}></button>
            </div>
            <form onSubmit={submitPortfolio}>
              <div className="modal-body">
                <div className="container-fluid">
                  <div className="row justify-content-center">
                    <div className="col-12">
                      <div className="mb-3">
                        <label htmlFor="portfolioName" className="form-label">Name</label>
                        <input id="portfolioName" type="text" className="form-control text-center" value={portfolioFormData.name} onChange={(e) => setPortfolioFormData({...portfolioFormData, name: e.target.value})} required />
                      </div>
                      <div className="mb-3 d-flex justify-content-center">
                        <div className="form-check">
                          <input type="checkbox" className="form-check-input" id="isPublic" checked={portfolioFormData.isPublic} onChange={(e) => setPortfolioFormData({...portfolioFormData, isPublic: e.target.checked})}/>
                          <label className="form-check-label" htmlFor="isPublic">Make Public</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer justify-content-center">
                <button type="button" className="btn btn-secondary" onClick={() => setShowPortfolioModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingPortfolio ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
};

export default PortfolioModal;