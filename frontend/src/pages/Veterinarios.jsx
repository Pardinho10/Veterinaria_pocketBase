import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

function Veterinarios() {
    const [veterinarios, setVeterinarios] = useState([]);
    const [form, setForm] = useState({ nombre: '', apellido: '', telefono: '', email: '', especialidad: '', numero_licencia: '' });

    useEffect(() => {
        fetchVeterinarios();
    }, []);

    const fetchVeterinarios = async () => {
        try {
            const res = await apiService.getVeterinarios();
            setVeterinarios(res.data);
        } catch (error) {
            alert('Error cargando veterinarios');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await apiService.createVeterinario(form);
            setForm({ nombre: '', apellido: '', telefono: '', email: '', especialidad: '', numero_licencia: '' });
            fetchVeterinarios();
        } catch (error) {
            alert('Error al crear veterinario');
        }
    };

    return (
        <div>
            <h2>👨‍⚕️ Gestión de Veterinarios</h2>
            <div className="card p-3 mb-4 shadow-sm">
                <h4>Nuevo Veterinario</h4>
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
                    <div className="col-md-6">
                        <input type="text" className="form-control" placeholder="Especialidad" value={form.especialidad} onChange={e => setForm({...form, especialidad: e.target.value})} required />
                    </div>
                    <div className="col-md-6">
                        <input type="text" className="form-control" placeholder="Número de Licencia" value={form.numero_licencia} onChange={e => setForm({...form, numero_licencia: e.target.value})} required />
                    </div>
                    <div className="col-md-12">
                        <button type="submit" className="btn btn-primary w-100">Guardar Veterinario</button>
                    </div>
                </form>
            </div>

            <table className="table table-hover bg-white shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Especialidad</th>
                        <th>Licencia</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {veterinarios.map(v => (
                        <tr key={v.id}>
                            <td>{v.nombre}</td>
                            <td>{v.apellido}</td>
                            <td>{v.especialidad}</td>
                            <td>{v.numero_licencia}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={async () => {
                                    // Note: delete veterinarian not explicitly added to apiService but we could add it.
                                    alert('Eliminar veterinario no implementado');
                                }}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Veterinarios;
