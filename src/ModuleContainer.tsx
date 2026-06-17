import "./index.css"
import "./iconStyles.css"
import ModuleCard from "./ModuleCard"

function ModuleContainer() {
    return (
        <>
            <div className="appContainer">
                <ModuleCard
                    name="Discord Moderation"
                    description="Ducky's Discord Moderation module allows for you to moderate your Discord server with ease."
                    icon={
                        <span className="material-symbols-outlined">construction</span>
                    }
                />
                <ModuleCard
                    name="Audit Logging"
                    description="Ducky's Audit Logging module allows for you to see what changes occur in your server."
                    icon={
                        <span className="material-symbols-outlined">assignment</span>
                    }
                />
                <ModuleCard
                    name="ERLC Integration"
                    description="Ducky's ERLC Integration module allows for you to manage and view your ERLC server without having to go in-game."
                    icon={
                        <span className="material-symbols-outlined">stadia_controller</span>
                    }
                />
                <ModuleCard
                    name="ERLC Regions"
                    description="Ducky's ERLC Regions module allows for you to seamlessly automate and manage players based on their locations on the map. These regions can be used across Ducky for features such as Linked VCs, Automations, and more."
                    icon={
                        <span className="material-symbols-outlined">map</span>
                    }
                />
                <ModuleCard
                    name="ERLC Server Logs"
                    description="Ducky's ERLC Server Logs module allows you to keep track of in-game activity, with a simple setup and fully customizable messages."
                    icon={
                        <span className="material-symbols-outlined">avg_pace</span>
                    }
                />
                <ModuleCard
                    name="Discord Server Statistics"
                    description="Ducky's Discord Server Statistics module allows you to display live statistics from your Discord server."
                    icon={
                        <span className="material-symbols-outlined">bar_chart</span>
                    }
                />
                <ModuleCard
                    name="Welcome/Autoroles"
                    description="Ducky's Welcome/Autoroles module allows for you to send a message to welcome your users in the specified channel, as well as give them up to 5 roles automatically."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Sessions"
                    description="Ducky's Sessions module allows for you to manage your sessions easily."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Staff Management"
                    description="Ducky's Staff Management module allows for you to infract and promote your staff members."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Roblox Punishments"
                    description="Ducky's Roblox Punishments module allows for you to manage and log punishments for your ERLC server"
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Roblox Verification"
                    description="Ducky's Roblox Verification module allows for you to add a layer of security to your server."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Discord Pings"
                    description="Ducky's Discord Pings module spares you from unnecessary pings and ghost pings."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Suggestions"
                    description="Ducky's Suggestions module allows you to smoothly collect feedback from community members through suggestions."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Shift Management"
                    description="Ducky's Shift Management module allows your staff to manage their shifts with ease. You can view shift statistics, administrate a shift, use GameLock to ensure staff are in-game before starting their shift, and more."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Activity Management"
                    description="Ducky's Activity Management module allows your staff to request LOAs, and allows for you to ensure your staff's activity."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
                <ModuleCard
                    name="Server Economy"
                    description="Ducky's Server Economy module allows for your members to have fun by collecting Money."
                    icon={
                        <span className="material-symbols-outlined">dashboard</span>
                    }
                />
            </div>
        </>
    );
}

export default ModuleContainer;