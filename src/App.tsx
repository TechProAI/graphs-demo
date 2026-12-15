import SparkLine from './components/Sparkline/SparkLine';

function App() {
  return (
    <div>
      <h3>First Pass Yield</h3>
      <h2>92.3%</h2>

      <SparkLine
        data={[95, 93, 94, 91, 93, 92.3]}
        color="#ef4444"
      />
    </div>
  );
}

export default App;