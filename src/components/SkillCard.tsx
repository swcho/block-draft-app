import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ShieldIcon from '@mui/icons-material/Shield';
import ShuffleIcon from '@mui/icons-material/Shuffle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Box, Chip, Tooltip } from '@mui/material';
import type { ReactNode } from 'react';

import type { SkillType } from '@/game/definition';

const SKILL_META: Record<
  SkillType,
  { label: string; description: string; icon: ReactNode; color: string }
> = {
  clairvoyance: {
    label: '투시',
    description: '상대 보드의 다음 예상 배치 위치를 3턴간 표시',
    icon: <VisibilityIcon fontSize="small" />,
    color: '#00BCD4',
  },
  shuffle: {
    label: '뒤섞기',
    description: '공유 큐 순서를 랜덤으로 재배치',
    icon: <ShuffleIcon fontSize="small" />,
    color: '#FF9800',
  },
  copy: {
    label: '복사',
    description: '상대가 방금 사용한 블록과 동일한 블록을 즉시 추가 배치',
    icon: <ContentCopyIcon fontSize="small" />,
    color: '#4CAF50',
  },
  shield: {
    label: '방어막',
    description: '다음 1회 상대 공격 효과 무효화',
    icon: <ShieldIcon fontSize="small" />,
    color: '#9C27B0',
  },
};

interface SkillCardProps {
  skill: SkillType;
  index: number;
  isMyTurn: boolean;
  onUse: (index: number) => void;
}

export function SkillCard({ skill, index, isMyTurn, onUse }: SkillCardProps) {
  const meta = SKILL_META[skill];

  return (
    <Tooltip title={meta.description} placement="left">
      <Chip
        icon={<Box sx={{ color: `${meta.color} !important` }}>{meta.icon}</Box>}
        label={`${index + 1}. ${meta.label}`}
        onClick={isMyTurn ? () => onUse(index) : undefined}
        variant="outlined"
        size="small"
        sx={{
          borderColor: meta.color,
          color: meta.color,
          cursor: isMyTurn ? 'pointer' : 'default',
          opacity: isMyTurn ? 1 : 0.5,
          '&:hover': isMyTurn ? { backgroundColor: `${meta.color}22` } : {},
          '& .MuiChip-icon': { color: meta.color },
        }}
      />
    </Tooltip>
  );
}

interface SkillHandProps {
  skills: SkillType[];
  isMyTurn: boolean;
  onUseSkill: (index: number) => void;
}

export function SkillHand({ skills, isMyTurn, onUseSkill }: SkillHandProps) {
  if (skills.length === 0) return null;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      {skills.map((skill, i) => (
        <SkillCard key={skill} skill={skill} index={i} isMyTurn={isMyTurn} onUse={onUseSkill} />
      ))}
    </Box>
  );
}
