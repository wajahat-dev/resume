import Modal1 from "react-modal";
import { Contexto } from "../appContext";
import { useState, useContext } from "react";
import styles from "../styles/modal.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { timeout } from "./helpers";
import emailjs from "emailjs-com";
import { buttonDisabled } from "../styles/spinningWheel.module.css";
import SpinningWheel from "../components/spinningWheel";
import { person } from "../data/profile";

export default function Modal() {
  const { modalIsOpen, setIsOpen } = useContext(Contexto);
  const [submitMessage, setSubmitMessage] = useState("");
  const [allowSend, setAllowSend] = useState(true);
  const [form, setForm] = useState({
    userName: "",
    userEmail: "",
    userPhoneNumber: "",
    userMessage: "",
  });
  const handleForm = (event) => {
    setForm({
      ...form,
      [event.target.id]:
        typeof event.target.value === "string"
          ? event.target.value
          : JSON.stringify(event.target.value),
    });
  };

  const closeModal = () => {
    setIsOpen(false);
  };
  const submitForm = async (e) => {
    e.preventDefault();
    const emailjsObj = {
      serviceId: "service_mqtr90a",
      templateId: "template_bx8pe44",
      userId: `${process.env.NEXT_PUBLIC_USER_ID}`,
    };
    try {
      if (allowSend) {
        setAllowSend(() => false);
        const result = await emailjs.send(
          emailjsObj.serviceId,
          emailjsObj.templateId,
          form,
          emailjsObj.userId
        );
        if (result.status == 200) {
          setSubmitMessage(() => "Message sent. Thanks!");
        } else {
          setSubmitMessage(() => `Message not sent. Please email ${person.email} instead.`);
        }
        console.log("result:", result);
        await timeout(2);
        closeModal();
        setSubmitMessage(() => "");
        await timeout(0.5);
        setAllowSend(() => true);
      }
    } catch (err) {
      console.error(err);
      if (allowSend) {
        setAllowSend(() => false);
        console.error(err);
        setSubmitMessage(() => `Message not sent. Please email ${person.email} instead.`);
        await timeout(2);
        closeModal();
        setSubmitMessage(() => "");
        await timeout(0.5);
        setAllowSend(() => true);
      }
    }
  };
  return (
    <Modal1
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      contentLabel="Send a message"
      closeTimeoutMS={500}
      className={{
        base: `${styles.baseContent}`,
        afterOpen: `${styles.afterOpenContent}`,
        beforeClose: `${styles.beforeCloseContent}`,
      }}
      overlayClassName={{
        base: `${styles.baseOverlay}`,
        afterOpen: `${styles.afterOpenOverlay}`,
        beforeClose: `${styles.beforeCloseOverlay}`,
      }}
    >
      <h1>Send a message</h1>
      <h2>I'll reply to the email address you enter.</h2>
      <form onSubmit={submitForm}>
        <ul>
          <li>
            <label htmlFor="userName">Name</label>
          </li>
          <li>
            <input
              type="text"
              id="userName"
              name="name"
              onChange={handleForm}
              required
            />
          </li>
        </ul>
        <ul>
          <li>
            <label htmlFor="userEmail">Email</label>
          </li>
          <li>
            <input
              type="email"
              id="userEmail"
              name="email"
              onChange={handleForm}
              required
            />
          </li>
        </ul>
        <ul>
          <li>
            <label htmlFor="userPhoneNumber">Phone (optional)</label>
          </li>
          <li>
            <input
              type="text"
              id="userPhoneNumber"
              name="phoneNumber"
              onChange={handleForm}
            />
          </li>
        </ul>
        <ul>
          <li>
            <label htmlFor="userMessage">Message</label>
          </li>
          <li>
            <textarea
              type="text"
              id="userMessage"
              name="message"
              onChange={handleForm}
              required
            />
          </li>
        </ul>
        <div>
          <div>
            <button
              disabled={allowSend ? false : true}
              type="submit"
              className={
                allowSend
                  ? `${styles.submitButton}`
                  : `${styles.submitButton} ${buttonDisabled}`
              }
            >
              {allowSend ? "Send message" : <SpinningWheel />}
            </button>
            <span>{submitMessage}</span>
          </div>
        </div>
      </form>
      <button type="button" aria-label="Close" onClick={closeModal} className={`${styles.cross}`}>
        <FontAwesomeIcon color="white" icon={faTimes} />
      </button>
    </Modal1>
  );
}
