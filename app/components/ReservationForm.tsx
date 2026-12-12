'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from './ReservationForm.module.css';

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [arrivalTime, setArrivalTime] = useState('');

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    setArrivalTime(`${tomorrow.getFullYear()}-${month}-${day}T09:30`);
  }, []);

  function submitReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className={styles.section} aria-labelledby="reservation-title">
      <div className={styles.heading}>
        <div>
          <p className="eyebrow">留个位置</p>
          <h2 id="reservation-title">好味道，<br /><span>提前约。</span></h2>
        </div>
        <p>提交后我们会在 10 分钟内联系你，确认到店时间。</p>
      </div>

      <form className={styles.form} onSubmit={submitReservation}>
        <div className={styles.formHeader}>
          <div><p>快速预约</p><span>RESERVATION</span></div>
          <span className={styles.calendar} aria-hidden="true">◫</span>
        </div>
        <div className={styles.fields}>
          <label className={styles.full}>到店时间<input name="time" type="datetime-local" value={arrivalTime} onChange={event => setArrivalTime(event.target.value)} required /></label>
          <label>联系人<input name="name" placeholder="您的称呼" required /></label>
          <label>手机号<input name="phone" type="tel" inputMode="tel" placeholder="138 0000 0000" required /></label>
          <label>到店人数<select name="guests" defaultValue="2"><option value="1">1 位</option><option value="2">2 位</option><option value="3">3 位</option><option value="4">4 位</option><option value="5+">5 位及以上</option></select></label>
          <label>选择门店<select name="store" defaultValue="chaoyang"><option value="chaoyang">朝阳有料路店</option><option value="dongcheng">东城锅气店</option><option value="haidian">海淀开吃店</option></select></label>
          <label className={styles.full}>备注<textarea name="note" rows={3} placeholder="例如：怕风、容易紧张、需要靠窗位" /></label>
        </div>
        <button type="submit" className={styles.submit}>发送预约 <span>↗</span></button>
        {submitted && <p className={styles.success} role="status">收到啦！我们会尽快和你确认。</p>}
      </form>
    </section>
  );
}
