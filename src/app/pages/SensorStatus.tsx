import { Radio, CheckCircle, XCircle } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { LevelRanges } from '../components/LevelRanges';
import { SensorTable } from '../components/SensorTable';
import { useSensors } from '../hooks/useSensors';

export function SensorStatus() {
  const { sensors: sensorData, error } = useSensors();
  // Counts come from the same data as the table so they always agree.
  // A sensor at a warning or critical level is still online.
  const offline = sensorData.filter((s) => s.status === 'offline').length;

  return (
    <div className="flex-1 space-y-6">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          icon={Radio}
          label="Total Sensors"
          value={sensorData.length}
          iconColor="#0B3C5D"
          iconBg="rgba(11, 60, 93, 0.1)"
        />
        <StatCard
          icon={CheckCircle}
          label="Online"
          value={sensorData.length - offline}
          valueColor="#2EC4B6"
          iconColor="#2EC4B6"
          iconBg="rgba(46, 196, 182, 0.1)"
        />
        <StatCard
          icon={XCircle}
          label="Offline"
          value={offline}
          valueColor="#DC2626"
          iconColor="#DC2626"
          iconBg="rgba(220, 38, 38, 0.1)"
        />
      </div>

      <LevelRanges sensors={sensorData} />

      {/* Main Table */}
      <SensorTable sensors={sensorData} error={error} />
    </div>
  );
}
