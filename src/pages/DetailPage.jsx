import React, {useEffect, useState} from 'react';
import {fetchSonde, fetchToilette} from "../api/sensors.js";
import { useParams, Link } from 'react-router-dom';
import '../styles/DetailPage.css';

/**
 * Composant de la page de détails.
 * Affiche les informations détaillées pour un appareil (sonde ou toilette)
 * en fonction de l'ID passé dans l'URL et du type passé en prop.
 *
 * @param {Object} props - Les propriétés du composant.
 * @param {'sonde' | 'toilette'} props.type - Le type d'appareil à afficher.
 * @returns {JSX.Element} La page de détails.
 */
function DetailPage({ type }) {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadDetail = async () => {
            try {
                setLoading(true);
                setError(null);
                let data;

                if (type === 'sonde') {
                    data = await fetchSonde(id);
                }
                else if (type === 'toilette') {
                    data = await fetchToilette(id);
                }
                else {
                    throw new Error("Erreur")
                }
                setItem(data);
            }
            catch (err) {
                console.error("Erreur lors du chargement", err);
                setError("Erreur chargement détails");
            }
            finally {
                setLoading(false);
            }
        }
        loadDetail();
    }, [id, type]); // Se relance si l'id ou type change

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return new Date(dateString).toLocaleString('fr-FR');
        } catch (e) {
            return 'Date invalide';
        }
    };

    // pendant le chargement
    if (loading) {
        return <p>Chargement...</p>
    }

    // si erreur
    if (error) {
        return<p>Erreur: {error}</p>
    }

    // si element pas trouvé
    if (!item) {
        return <p>Aucun détail trouvé pour cet élément.</p>
    }

    return (
        <div className="detail-container">
            {/* Applique la classe pour le lien retour */}
            <Link to="/" className="back-link">⬅️ Retour à la liste</Link>

            <h2>Détails {type === 'sonde' ? `Sonde ${item.device_id || item._id}` : `Toilette ${item.device_id || item._id}`}</h2>

            {/* Utilise la classe pour la liste */}
            <ul className="detail-list">
                <li><strong>ID MongoDB:</strong> <span>{item._id}</span></li>
                {item.device_id && <li><strong>Device ID:</strong> <span>{item.device_id}</span></li>}

                {/* Champs spécifiques Sonde */}
                {type === 'sonde' && (
                    <>
                        {item.haut !== undefined && <li><strong>Hauteur:</strong> <span>{item.haut}</span></li>}
                        {item.volt !== undefined && <li><strong>Voltage:</strong> <span>{item.volt}</span></li>}
                        {item.type && <li><strong>Type:</strong> <span>{item.type}</span></li>}
                    </>
                )}

                {/* Champs spécifiques Toilette */}
                {type === 'toilette' && (
                    <>
                        {item.occupancy !== undefined &&
                            <li>
                                <strong>Occupation:</strong>
                                {/* Applique les classes spécifiques pour occupé/libre */}
                                <span
                                    className={item.occupancy === 'occupied' ? 'detail-value-occupied' : 'detail-value-vacant'}>
                  {item.occupancy === 'occupied' ? 'Occupé' : 'Libre'}
                </span>
                            </li>
                        }
                        {item.battery !== undefined &&
                            <li>
                                <strong>Batterie:</strong>
                                {/* Applique la classe spécifique si batterie faible */}
                                <span className={item.battery < 20 ? 'detail-value-low-battery' : ''}>
                  {item.battery}% {item.battery < 20 ? ' (Faible !)' : ''}
                </span>
                            </li>
                        }
                        {item.distance !== undefined &&
                            <li><strong>Distance:</strong> <span>{item.distance}</span></li>}
                        {item.calibration_status &&
                            <li><strong>Calibration:</strong> <span>{item.calibration_status}</span></li>}
                    </>
                )}

                {/* Champs communs */}
                {item.received_at && <li><strong>Reçu le:</strong> <span>{formatDate(item.received_at)}</span></li>}
                {item.inserted_at && <li><strong>Inséré le:</strong> <span>{formatDate(item.inserted_at)}</span></li>}
                {item.owner && <li><strong>Owner:</strong> <span>{item.owner}</span></li>}

                {/* Affiche les autres champs non prévus */}
                {Object.entries(item)
                    .filter(([key]) => !['_id', 'device_id', 'haut', 'volt', 'type', 'occupancy', 'battery', 'distance', 'calibration_status', 'received_at', 'inserted_at', 'owner'].includes(key))
                    .map(([key, value]) => (
                        <li key={key}>
                            <strong>{key}:</strong>
                            <span>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</span>
                        </li>
                    ))}
            </ul>
        </div>
    );
}

export default DetailPage;