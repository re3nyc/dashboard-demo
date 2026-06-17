import { useState } from 'react'
import "./iconStyles.css";

interface ModuleCardProps {
    name: string;
    description: string;
    icon: React.ReactNode;
}

function ModuleCard({ name, description, icon }: ModuleCardProps) {

    const [hovered, setHovered] = useState(false);

    return (
        <>
            <div
                className="moduleContainer"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                    boxShadow:
                        hovered
                            ? "0 0 10px #fff94d"
                            : "0 0 0 rgb(255, 255, 255)",
                    transition: "box-shadow 0.3s ease"
                }}
            >
                <h2 className="moduleTitle">{name}</h2>
                <p className="moduleDescription"><i>{description}</i></p>
                <div className="moduleIcon">{icon}</div>
            </div >
        </>
    );
}

export default ModuleCard;