import Button from './Button';
import styles from './ConfirmBox.module.css';

// Confirm character deletion
export default function ConfirmBox({ name, onConfirm, onCancel }) {
    return (
        <div className={styles.confirmBox}>

            <p>Are you sure you want to delete {name}?</p>

            <Button onClick={onConfirm}>
                Yes, Delete
            </Button>

            <Button onClick={onCancel}>
                No, Cancel
            </Button>

        </div>
    );
}