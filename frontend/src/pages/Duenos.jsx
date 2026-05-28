import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

function Duenos() {
    const [duenos, setDuenos] = useState([]);
    const [form, setForm] = useState({ nombre: '', apellido: '', telefono: '', email: '', direccion: '' });

    useEffect(() => {
        fetchDuenos();
    }, []);

    const fetchDuenos = async () => {
        try {
            const res = await apiService.getDuenos();
            setDuenos(res.data);
        } catch (error) {
            alert('Error cargando dueños');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await apiService.createDueno(form);
            setForm({ nombre: '', apellido: '', telefono: '', email: '', direccion: '' });
            fetchDuenos();
        } catch (error) {
            alert('Error al crear dueño');
        }
    };

    return (
        <div>
            <h2>👥 Gestión de Dueños</h2>
            <div className="card p-3 mb-4 shadow-sm">
                <h4>Nuevo Dueño</h4>
                <form onSubmit={handleSubmit} className="row g-3">
                    <div className="col-md-3">
                        <input type="text" className="form-control" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <input type="text" className="form-control" placeholder="Apellido" value={form.apellido} onChange={e => setForm({...form, apellido: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <input type="email" className="form-control" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <input type="text" className="form-control" placeholder="Teléfono" value={form.telefono} onChange={e => setForm({...form, telefono: e.target.value})} required />
                    </div>
                    <div className="col-md-9">
                        <input type="text" className="form-control" placeholder="Dirección" value={form.direccion} onChange={e => setForm({...form, direccion: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <button type="submit" className="btn btn-primary w-100">Guardar Dueño</button>
                    </div>
                </form>
            </div>

            <table className="table table-hover bg-white shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {duenos.map(d => (
                        <tr key={d.id}>
                            <td>{d.nombre}</td>
                            <td>{d.apellido}</td>
                            <td>{d.email}</td>
                            <td>{d.telefono}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={async () => {
                                    await apiService.deleteDueno(d.id);
                                    fetchDuenos();
                                }}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Duenos;
