import type { Challenge } from '../../types/challenge';

interface ChallengeHeaderProps {
  challenge: Challenge;
  challengeNumber: number;
  totalChallenges: number;
}

export default function ChallengeHeader({ challenge, challengeNumber, totalChallenges }: ChallengeHeaderProps) {
  return (
    <div className="text-center mb-4">
      <div className="text-cyber-cyan/70 text-sm mb-2">
        Challenge {challengeNumber} of {totalChallenges}
      </div>
      <h2 className="text-2xl font-bold neon-text mb-2">{challenge.title}</h2>
      <p className="text-cyber-white/80 max-w-2xl mx-auto">{challenge.description}</p>
    </div>
  );
}

