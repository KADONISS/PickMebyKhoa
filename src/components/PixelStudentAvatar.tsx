import React from 'react';
import type { Student } from '../types';

const CHARACTER_COLUMNS = 9;

function getCharacterIndex(student: Student) {
  const value = student.id || student.name;
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }

  return hash % CHARACTER_COLUMNS;
}

interface PixelStudentAvatarProps {
  student: Student;
  size?: number;
  className?: string;
}

export const PixelStudentAvatar: React.FC<PixelStudentAvatarProps> = ({
  student,
  size = 32,
  className = '',
}) => {
  const characterIndex = getCharacterIndex(student);

  return (
    <span
      aria-hidden="true"
      className={`pixel-student-avatar ${className}`.trim()}
      style={{
        width: size,
        height: size,
        backgroundSize: `${size * CHARACTER_COLUMNS}px ${size * 3}px`,
        backgroundPosition: `-${characterIndex * size}px 0`,
      }}
    />
  );
};
