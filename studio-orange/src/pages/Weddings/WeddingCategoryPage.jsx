import React from 'react';
import { useParams } from 'react-router-dom';
import CategoryLanding from '../shared/CategoryLanding';
import './WeddingCategoryPage.css';

export default function WeddingCategoryPage() {
  const { category } = useParams();
  return <CategoryLanding kind="wedding" category={category} />;
}
