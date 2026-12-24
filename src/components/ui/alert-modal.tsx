import { Modal } from './modal';

export interface AlertMessage {
    title: string;
    body: string;
}

interface AlertModalProps {
    message: AlertMessage | null;
    onClose: () => void;
}

export function AlertModal({ message, onClose }: AlertModalProps) {
    if (!message) return null;

    return (
        <Modal open onClose={onClose}>
            <h2 className="text-2xl font-bold mb-4">{message.title}</h2>
            <div className="text-xl mb-6">
                <p>{message.body}</p>
            </div>
            <div className="flex space-x-4">
                <button className="bg-brand-rose text-white py-1 px-4 rounded hover:bg-brand-terracotta" onClick={onClose}>
                    Close
                </button>
            </div>
        </Modal>
    );
}
