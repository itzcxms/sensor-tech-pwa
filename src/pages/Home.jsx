import React, {useEffect, useState} from "react";
import { Link } from 'react-router-dom';

import '../styles/Home.css'
import {fetchSondes, fetchToilettes} from "../api/sensors.js";

/**
 * Composant de la page d'accueil.
 * Affiche les listes des sondes et des toilettes récupérées depuis l'API.
 * Gère les états de chargement et d'erreur.
 * @returns {JSX.Element} La page d'accueil.
 */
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
        // Utilise la classe principale du container
        <div className="home-container">
            {/* Section Sondes */}
            <section>
                <h2>Sondes ({sondes.length})</h2>
                {sondes.length > 0 ? (
                    // Utilise la classe pour la liste
                    <ul className="items-list">
                        {sondes.map(sonde => (
                            // Utilise la classe pour chaque carte
                            <li key={sonde._id} className="item-card">
                                <Link to={`/sonde/${sonde._id}`}>
                                    {/* Utilise les classes pour les détails */}
                                    <div className="device-id">{sonde.device_id || sonde._id}</div>
                                    <div className="details">
                                        {sonde.haut && `Hauteur: ${sonde.haut}`}
                                        {sonde.received_at && ` | Reçu le: ${new Date(sonde.received_at).toLocaleString()}`}
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucune sonde trouvée.</p>
                )}
            </section>

            {/* Section Toilettes */}
            <section>
                <h2>Toilettes ({toilettes.length})</h2>
                {toilettes.length > 0 ? (
                    <ul className="items-list">
                        {toilettes.map(toilette => (
                            <li key={toilette._id} className="item-card">
                                <Link to={`/toilette/${toilette._id}`}>
                                    <div className="device-id">{toilette.device_id || toilette._id}</div>
                                    <div className="details">
                                        État: {toilette.occupancy === 'occupied' ? 'Occupé 🔴' : 'Libre 🟢'}
                                        {typeof toilette.battery === 'number' && ` | Batterie: ${toilette.battery}%`}
                                        {/* Utilise la classe pour l'avertissement */}
                                        {toilette.battery < 20 && (
                                            <span className="battery-warning">⚠️ Faible</span>
                                        )}
                                    </div>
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