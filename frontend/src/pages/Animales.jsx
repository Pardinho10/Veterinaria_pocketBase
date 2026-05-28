import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

function Animales() {
    const [animales, setAnimales] = useState([]);
    const [duenos, setDuenos] = useState([]);
    const [form, setForm] = useState({ nombre: '', especie: 'PERRO', raza: '', edad: '', peso: '', dueno: '' });

    useEffect(() => {
        fetchAnimales();
        fetchDuenos();
    }, []);

    const fetchAnimales = async () => {
        try {
            const res = await apiService.getAnimales();
            setAnimales(res.data);
        } catch (error) {
            alert('Error cargando animales');
        }
    };

    const fetchDuenos = async () => {
        try {
            const res = await apiService.getDuenos();
            setDuenos(res.data);
        } catch (error) {
            console.error('Error cargando dueños');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await apiService.createAnimal(form);
            setForm({ nombre: '', especie: 'PERRO', raza: '', edad: '', peso: '', dueno: '' });
            fetchAnimales();
        } catch (error) {
            alert('Error al crear animal');
        }
    };

    return (
        <div>
            <h2>🐾 Gestión de Animales</h2>
            <div className="card p-3 mb-4 shadow-sm">
                <h4>Nuevo Animal</h4>
                <form onSubmit={handleSubmit} className="row g-3">
                    <div className="col-md-3">
                        <input type="text" className="form-control" placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <select className="form-select" value={form.especie} onChange={e => setForm({...form, especie: e.target.value})}>
                            <option value="PERRO">Perro</option>
                            <option value="GATO">Gato</option>
                            <option value="AVE">Ave</option>
                            <option value="EXOTICO">Exótico</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <input type="text" className="form-control" placeholder="Raza" value={form.raza} onChange={e => setForm({...form, raza: e.target.value})} />
                    </div>
                    <div className="col-md-3">
                        <input type="number" className="form-control" placeholder="Edad" value={form.edad} onChange={e => setForm({...form, edad: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <input type="number" step="0.01" className="form-control" placeholder="Peso (kg)" value={form.peso} onChange={e => setForm({...form, peso: e.target.value})} required />
                    </div>
                    <div className="col-md-6">
                        <select className="form-select" value={form.dueno} onChange={e => setForm({...form, dueno: e.target.value})} required>
                            <option value="">Seleccione el Dueño</option>
                            {duenos.map(d => <option key={d.id} value={d.id}>{d.nombre} {d.apellido}</option>)}
                        </select>
                    </div>
                    <div className="col-md-3">
                        <button type="submit" className="btn btn-primary w-100">Guardar Animal</button>
                    </div>
                </form>
            </div>

            <table className="table table-hover bg-white shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>Nombre</th>
                        <th>Especie</th>
                        <th>Raza</th>
                        <th>Dueño</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {animales.map(a => (
                        <tr key={a.id}>
                            <td>{a.nombre}</td>
                            <td>{a.especie}</td>
                            <td>{a.raza}</td>
                            <td>{a.dueno_nombre}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={async () => {
                                    await apiService.deleteAnimal(a.id);
                                    fetchAnimales();
                                }}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Animales;
