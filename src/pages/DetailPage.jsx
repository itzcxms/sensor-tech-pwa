import React, {useEffect, useState} from 'react';
import {fetchSonde, fetchToilette} from "../api/sensors.js";
import { useParams, Link } from 'react-router-dom';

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
                setItem(data.data);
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
        <div>
            {/* Lien pour revenir en arrière (vers la page d'accueil) */}
            <Link to="/">⬅️ Retour à la liste</Link>

            <h2>Détails {type === 'sonde' ? 'de la Sonde' : 'de la Toilette'}</h2>
            {/* Affiche l'ID du device ou l'ID mongo */}
            <p><strong>Device ID:</strong> {item.device_id || item._id}</p>

            {/* Affiche toutes les propriétés de l'objet item */}
            <pre>{JSON.stringify(item, null, 2)}</pre>
        </div>
    );
}

export default DetailPage;