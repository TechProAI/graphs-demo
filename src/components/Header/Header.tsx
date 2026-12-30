import './Header.css'

export default function Header() {

    return (
        <div className="header-main">
            <div className='header-left'>
                <h4>Executive Quality Control Tower</h4>
                <p>Real-time global quality and manufacturing intelligence</p>
            </div>
            <div className='header-mid'>
                <select>
                    <option value="24-hours">Last 24 hours</option>
                    <option value="7-days">Last 7 days</option>
                    <option value="30-days">Last 30 days</option>
                    <option value="90-days">Last 90 days</option>
                    <option value="12-months">Last 12 months</option>
                    <option value="18-months">Last 18 months</option>
                </select>
                <select>
                    <option value="all-regions">All Regions</option>
                    <option value="europe">Europe</option>
                    <option value="north-america">North America</option>
                    <option value="south-america">South America</option>
                    <option value="asia">Asia Pacific</option>
                    <option value="mea">MEA</option>
                </select>
                <select>
                    <option value="all-divisions">All Divisions</option>
                    <option value="power-products">Power Products</option>
                    <option value="secure-power">Secure Power</option>
                    <option value="industrial-automation">Industrial Automation</option>
                    <option value="home-distribution">Home & Distribution</option>
                    <option value="digital-energy">Digital Energy</option>
                </select>
            </div>
            <div className='header-right'>
                <div className='profile-icon'>AG</div>
                <div className='profile-name'>
                    <span>Abinesh Gowtham</span>
                    <p>Global Quality Leader</p>
                </div>
            </div>
        </div>
    )
}