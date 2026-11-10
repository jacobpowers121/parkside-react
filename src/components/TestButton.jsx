function TestButton({buttonText, buttonColor}) {
    return (
        <>
            <button 
                type="button" 
                style={{ 
                    borderRadius: '25px',
                    borderColor: 'white',
                    maxWidth: '100px',
                    height: '50px',
                    fontSize: '16px',
                    backgroundColor: buttonColor || 'black', 
                    color: 'white' 
                }}
            >
                {buttonText}
            </button>
        </>
    );
}

export default TestButton;