import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

function Citas() {
    const [citas, setCitas] = useState([]);
    const [animales, setAnimales] = useState([]);
    const [veterinarios, setVeterinarios] = useState([]);
    const [form, setForm] = useState({ animal: '', veterinario: '', fecha: '', motivo: '' });

    useEffect(() => {
        fetchCitas();
        fetchAnimales();
        fetchVeterinarios();
    }, []);

    const fetchCitas = async () => {
        try {
            const res = await apiService.getCitas();
            setCitas(res.data);
        } catch (error) {
            alert('Error cargando citas');
        }
    };

    const fetchAnimales = async () => {
        try {
            const res = await apiService.getAnimales();
            setAnimales(res.data);
        } catch (error) {
            console.error('Error cargando animales');
        }
    };

    const fetchVeterinarios = async () => {
        try {
            const res = await apiService.getVeterinarios();
            setVeterinarios(res.data);
        } catch (error) {
            console.error('Error cargando veterinarios');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await apiService.createCita(form);
            setForm({ animal: '', veterinario: '', fecha: '', motivo: '' });
            fetchCitas();
        } catch (error) {
            alert('Error al crear cita');
        }
    };

    return (
        <div>
            <h2>📅 Gestión de Citas</h2>
            <div className="card p-3 mb-4 shadow-sm">
                <h4>Nueva Cita</h4>
                <form onSubmit={handleSubmit} className="row g-3">
                    <div className="col-md-4">
                        <select className="form-select" value={form.animal} onChange={e => setForm({...form, animal: e.target.value})} required>
                            <option value="">Seleccione el Animal</option>
                            {animales.map(a => <option key={a.id} value={a.id}>{a.nombre} ({a.especie})</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <select className="form-select" value={form.veterinario} onChange={e => setForm({...form, veterinario: e.target.value})} required>
                            <option value="">Seleccione el Veterinario</option>
                            {veterinarios.map(v => <option key={v.id} value={v.id}>{v.nombre} {v.apellido}</option>)}
                        </select>
                    </div>
                    <div className="col-md-4">
                        <input type="datetime-local" className="form-control" value={form.fecha} onChange={e => setForm({...form, fecha: e.target.value})} required />
                    </div>
                    <div className="col-md-9">
                        <textarea className="form-control" placeholder="Motivo de la consulta" value={form.motivo} onChange={e => setForm({...form, motivo: e.target.value})} required></textarea>
                    </div>
                    <div className="col-md-3">
                        <button type="submit" className="btn btn-primary w-100">Agendar Cita</button>
                    </div>
                </form>
            </div>

            <table className="table table-hover bg-white shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>Fecha</th>
                        <th>Animal</th>
                        <th>Veterinario</th>
                        <th>Motivo</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {citas.map(c => (
                        <tr key={c.id}>
                            <td>{new Date(c.fecha).toLocaleString()}</td>
                            <td>{c.animal_nombre}</td>
                            <td>{c.veterinario_nombre}</td>
                            <td>{c.motivo}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={async () => {
                                    await apiService.deleteCita(c.id);
                                    fetchCitas();
                                }}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Citas;
