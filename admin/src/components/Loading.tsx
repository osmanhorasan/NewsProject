const Loading = () => {
    return <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 104
    }}>
        <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Yükleniyor...</span>
        </div>
    </div>
}


export { Loading };