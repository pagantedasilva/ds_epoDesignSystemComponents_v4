import React from 'react';

export default {
  title: 'CSS/Utilities/Grid',
};

export const Blog = () => {
  return (
    <div className="d-grid grid-cols-4 grid-rows-3 gap-m">
      <div className="header col-span-4 row-span-1 bg-secondary p-m">Header</div>
      <div className="sidebar col-span-1 row-span-2 bg-overlays text-inverted p-m">Sidebar</div>
      <div className="main col-span-3 row-span-2 p-m">Main Content</div>
      <div className="footer col-span-4 row-span-1 bg-secondary p-l text-center">Footer</div>
    </div>
  );
};

export const Galery = () => {
  return (
    <div className="d-grid grid-minmax-200 gap-m">
      <div className="item">
        <img src="https://picsum.photos/200/300" alt="Image 1" />
      </div>
      <div className="item">
        <img src="https://picsum.photos/200/300" alt="Image 1" />
      </div>
      <div className="item">
        <img src="https://picsum.photos/200/300" alt="Image 1" />
      </div>
      <div className="item">
        <img src="https://picsum.photos/200/300" alt="Image 1" />
      </div>
      <div className="item">
        <img src="https://picsum.photos/200/300" alt="Image 1" />
      </div>
    </div>
  );
};

export const DashboardGridTemplate = () => {
  return (
    <div className="d-grid grid-template-areas-1 gap-m">
      <div className="g-header bg-secondary p-m">Header</div>
      <div className="g-sidebar bg-overlays text-inverted p-m">Sidebar</div>
      <div className="g-main">Main Area</div>
      <div className="g-footer bg-secondary p-l text-center">Footer</div>
    </div>
  );
};

export const News = () => {
  return (
    <div className="d-grid grid-cols-6 grid-rows-5 gap-s">
      <div className="item col-span-6 row-span-1  bg-secondary p-m">Top News</div>
      <div className="item col-span-2 row-span-2  bg-secondary p-m">News Category 1</div>
      <div className="item col-span-4 row-span-2  bg-secondary p-m">Featured Article</div>
      <div className="item col-span-1 row-span-2  bg-secondary p-m">Advertisement</div>
      <div className="item col-span-5 row-span-2  bg-secondary p-m">General News</div>
      <div className="item col-span-6 row-span-1  bg-secondary p-l text-center">Footer</div>
    </div>
  );
};

export const ECommerceAutofit = () => {
  return (
    <div className="d-grid grid-minmax-300 gap-s">
      <div className="item bg-secondary p-m">Producto 1</div>
      <div className="item bg-secondary p-m">Producto 2</div>
      <div className="item bg-secondary p-m">Producto 3</div>
    </div>
  );
};

export const Contact = () => {
  return (
    <div className="d-grid grid-cols-3 gap-m grid-flow-dense">
      <div className="item col-span-3 bg-secondary p-m">Información de Contacto</div>
      <div className="item col-span-2 bg-secondary p-m">Formulario</div>
      <div className="item bg-secondary p-m">Ubicación</div>
    </div>
  );
};

/* export const NewsMobile = () => {
	return (
		<div className="d-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-m">
			<div className="item">Noticia 1</div>
			<div className="item">Noticia 2</div>
			<div className="item">Noticia 3</div>
		</div>
	);
}; */

/* export const DashboardSubgrid = () => {
	return (
		<div className="d-grid grid-cols-3 gap-m">
			<div className="sidebar col-span-1">
				<div className="d-grid grid-cols-subgrid">
					<div className="item">Menu 1</div>
					<div className="item">Menu 2</div>
				</div>
			</div>
			<div className="content col-span-2">
				Contenido Principal
			</div>
		</div>
	);
}; */

export const User = () => {
  return (
    <div className="grid grid-template-areas-2 gap-m">
      <div className="g-avatar justify-self-center align-self-start bg-overlays text-inverted p-m">Avatar</div>
      <div className="g-info bg-secondary p-m">Información del Usuario</div>
      <div className="g-description bg-secondary p-m">Descripción</div>
    </div>
  );
};

export const DashboardSubgrid = () => {
  return (
    <div className="dashboard d-grid grid-template-columns gap-m" style={{ '--grid-template-columns': '1fr 3fr' }}>
      <div className="sidebar grid-column-1 bg-overlays text-inverted p-m">Sidebar</div>
      <div className="main-content d-grid grid-cols-subgrid grid-column-2 bg-secondary p-m gap-m">
        <div
          className="stats d-grid gap-m grid-template-columns gap-m"
          style={{ '--grid-template-columns': 'repeat(2, 1fr)' }}
        >
          <div className="daily-stats bg-light border rounded p-m">Daily Stats</div>
          <div className="monthly-stats bg-light border rounded p-m">Monthly Stats</div>
        </div>
        <div className="details grid-column bg-light border rounded p-m" style={{ '--grid-column': '1 / -1' }}>
          Detailed Info
        </div>
      </div>
    </div>
  );
};

export const NewsSubgrid = () => {
  return (
    <div
      className="news-container d-grid grid-template-columns gap-m"
      style={{ '--grid-template-columns': 'repeat(auto-fit, minmax(250px, 1fr))' }}
    >
      <div className="article col-span-2 bg-secondary p-m">Article 1</div>
      <div className="article col-span-2 bg-secondary p-m">Article 2</div>
      <div className="article-details d-grid grid-cols-subgrid col-span-2 bg-secondary p-m">
        <div className="detail col-span-1 bg-light border rounded p-m">Detail 1</div>
        <div className="detail col-span-1 bg-light border rounded p-m">Detail 2</div>
      </div>
    </div>
  );
};

export const NewsSubgrid2 = () => {
  return (
    <div
      className="news-container d-grid grid-template-columns gap-m"
      style={{ '--grid-template-columns': 'repeat(auto-fit, minmax(250px, 1fr))' }}
    >
      <div className="article col-span-2 bg-secondary p-m">Article 1</div>
      <div className="article col-span-2 bg-secondary p-m">Article 2</div>
      <div className="article-details d-grid grid-cols-subgrid col-span-2 bg-secondary p-m gap-m">
        <div className="detail col-span-1 bg-light border rounded p-m">Detail 1</div>
        <div className="detail col-span-1 bg-light border rounded p-m">Detail 2</div>
      </div>
      <div className="article-details d-grid grid-minmax-300 col-span-2 bg-secondary p-m gap-m">
        <div className="detail col-span-1 bg-light border rounded p-m">Detail 1</div>
        <div className="detail col-span-1 bg-light border rounded p-m">Detail 2</div>
      </div>
    </div>
  );
};

export const GallerySubgrid = () => {
  return (
    <div className="gallery d-grid grid-template-columns gap-m" style={{ '--grid-template-columns': 'repeat(4, 1fr)' }}>
      <div className="image-row d-grid grid-cols-subgrid  gap-m">
        <img src="https://picsum.photos/200/300" className="w-100 h-auto" alt="Image 1" />
        <img src="https://picsum.photos/200/300" className="w-100 h-auto" alt="Image 2" />
      </div>
      <div className="image-row d-grid grid-cols-subgrid  gap-m">
        <img src="https://picsum.photos/200/300" className="w-100 h-auto" alt="Image 3" />
        <img src="https://picsum.photos/200/300" className="w-100 h-auto" alt="Image 4" />
      </div>
    </div>
  );
};
