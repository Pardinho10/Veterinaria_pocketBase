import React from 'react';

function Dashboard() {
    return (
        <div>
            <h2>🏠 Dashboard</h2>
            <div className="row mt-4">
                <div className="col-md-4">
                    <div className="card bg-primary text-white p-4 shadow-sm">
                        <h3>Dueños</h3>
                        <p className="display-4">12</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card bg-success text-white p-4 shadow-sm">
                        <h3>Animales</h3>
                        <p className="display-4">25</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card bg-warning text-dark p-4 shadow-sm">
                        <h3>Citas Hoy</h3>
                        <p className="display-4">5</p>
                    </div>
                </div>
            </div>
            <div className="mt-5">
                <h4>Próximas Citas</h4>
                <p className="text-muted">Aquí se listarán las citas programadas para hoy.</p>
            </div>
        </div>
    );
}

export default Dashboard;
