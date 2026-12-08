import Icon from "./Icon";
export default function ProjectVisual({ project }) {
  const { visual, title } = project;
  return (
    <div
      className={"project-visual " + visual}
      role="img"
      aria-label={title + " concept summary: not an application screenshot"}
    >
      <div className="visual-top" aria-hidden="true">
        <span>PROJECT OVERVIEW</span>
        <span>
          {project.number} / {project.category.toUpperCase()}
        </span>
      </div>
      {visual === "store" ? (
        <div className="visual-center store-visual" aria-hidden="true">
          <div className="visual-brand">
            Tinda<span>Track</span>
          </div>
          <div className="flow-diagram">
            {["Inventory", "Point of sale", "Receipts", "Customer credit"].map(
              (label, i) => (
                <div key={label} className="flow-box">
                  <span>0{i + 1}</span>
                  {label}
                </div>
              ),
            )}
          </div>
        </div>
      ) : visual === "receipt" ? (
        <div className="visual-center receipt-visual" aria-hidden="true">
          <div className="receipt-paper">
            <div className="receipt-brand">
              Sukli<span>.</span>
            </div>
            <span>DAILY EXPENSE TRACKER</span>
            <div className="receipt-line" />
            {["Add expenses", "Filter by category", "Track spending"].map(
              (feature) => (
                <div className="receipt-item" key={feature}>
                  {feature}
                  <span>✓</span>
                </div>
              ),
            )}
            <div className="receipt-line" />
            <strong>Organize your day.</strong>
          </div>
        </div>
      ) : visual === "hardware" ? (
        <div className="visual-center hardware-visual" aria-hidden="true">
          <div className="hardware-icon">
            <Icon name="chip" size={58} />
          </div>
          <div className="hardware-title">Arduino Uno R4 WiFi</div>
          <p>Library noise monitoring</p>
        </div>
      ) : (
        <div className="visual-center research-visual" aria-hidden="true">
          <div className="research-node">Library</div>
          <div aria-hidden="true" className="comparison-symbol">
            ↔
          </div>
          <div className="research-node">Cafeteria</div>
          <p>Particulate matter comparison</p>
        </div>
      )}
      <div className="visual-bottom" aria-hidden="true">
        Summary illustration <span>NOT A SCREENSHOT</span>
      </div>
    </div>
  );
}
