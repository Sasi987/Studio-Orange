import React from 'react';
import { useParams } from 'react-router-dom';
import CategoryLanding from '../shared/CategoryLanding';
import './BabyPhotographyPage.css';

export default function BabyPhotographyPage() {
  const { category } = useParams();
  return <CategoryLanding kind="baby" category={category} />;
}
