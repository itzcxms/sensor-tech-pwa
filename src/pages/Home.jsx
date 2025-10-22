import React, {useEffect, useState} from "react";
import { Link } from 'react-router-dom';

import '../styles/Home.css'
import {fetchSondes, fetchToilettes} from "../api/sensors.js";

function Home() {
    const [sondes, setSondes] = useState([]);
    const [toilettes, setToilettes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                setError(null);

                const [sondesData, toilettesData] = await Promise.all([
                    fetchSondes(),
                    fetchToilettes(),
                ]);

                setSondes(sondesData.data || []);
                setToilettes(toilettesData.data || []);
            }
            catch (err) {
                console.error("Erreur lors du chargement", err);
                setError("Impossible de charger les données. Vérifiez votre connexion.");
            }
            finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    // pendant le chargement
    if (loading) {
        return <p>Chargement...</p>
    }

    // si erreur
    if (error) {
        return<p>Erreur: {error}</p>
    }

    // affichage normal
    return (
        <div className="home-container">
            {/* Colonne des Sondes */}
            <section className="column">
                <h2>Sondes ({sondes.length})</h2>
                {sondes.length > 0 ? (
                    <ul>
                        {sondes.map(sonde => (
                            <li key={sonde._id}>
                                <Link to={`/sonde/${sonde._id}`}>
                                    {/* Utilise device_id s'il existe, sinon l'ID mongo */}
                                    {sonde.device_id || sonde._id}
                                    {/* Affiche la hauteur si dispo */}
                                    {sonde.haut && ` - Hauteur: ${sonde.haut}`}
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucune sonde trouvée.</p>
                )}
            </section>

            {/* Colonne des Toilettes */}
            <section className="column">
                <h2>Toilettes ({toilettes.length})</h2>
                {toilettes.length > 0 ? (
                    <ul>
                        {toilettes.map(toilette => (
                            <li key={toilette._id}>
                                <Link to={`/toilette/${toilette._id}`}>
                                    {/* Utilise device_id s'il existe, sinon l'ID mongo */}
                                    {toilette.device_id || toilette._id}
                                    {/* Affiche l'état d'occupation */}
                                    - État: {toilette.occupancy || 'N/A'}
                                    {/* Indicateur de batterie faible */}
                                    {toilette.battery < 20 && ' ⚠️ Batterie faible'}
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucune toilette trouvée.</p>
                )}
            </section>
        </div>
    );
}

export default Home;