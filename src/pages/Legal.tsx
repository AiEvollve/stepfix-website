import { Link } from 'react-router-dom';
import { SITE, hasSupport } from '../lib/site';

type Block = [string, string[]];
const contact = hasSupport() ? `Contact us${SITE.email ? ` at ${SITE.email}` : ''} or through Help in the app.` : 'Contact us through Help in the app.';

/** Plain-language legal pages, in English. They follow the summary shown inside the apps. */
function Doc({ title, intro, blocks }: { title: string; intro: string; blocks: Block[] }) {
  return (
    <article className="doc">
      <div className="wrap narrow">
        <h1>{title}</h1>
        <p className="faint">Last updated: {SITE.legalUpdated}</p>
        <p className="lead">{intro}</p>
        {blocks.map(([h, items]) => (
          <section key={h}>
            <h2>{h}</h2>
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        ))}
        <p className="faint">See also: <Link to="/terms">Terms of use</Link> · <Link to="/privacy">Privacy policy</Link> · <Link to="/delete-account">Delete account</Link></p>
      </div>
    </article>
  );
}

export const Terms = () => (
  <Doc
    title="Terms of use"
    intro={`These terms apply when you use the StepFix apps and this website, run by ${SITE.company}. By creating an account you agree to them.`}
    blocks={[
      ['What StepFix does', [
        'StepFix connects customers with independent service professionals (plumbers, electricians, car mechanics and cleaners).',
        'The professional who visits is responsible for the work they do. StepFix is not the employer of the professionals.',
      ]],
      ['Bookings and prices', [
        'Every visit has a fixed visit charge, shown before you confirm a booking.',
        'Parts and labour are quoted by the professional after inspection. Work starts only after you approve the quote in the app.',
        'If you decline the quote, you pay only the visit charge.',
        'Share the start code only with the professional who arrives at your address.',
      ]],
      ['Cancellations', [
        'You can cancel free of charge until a professional is on the way.',
        'After that a cancellation fee applies, because the professional has already started travelling.',
        'If no professional accepts your request, you are not charged.',
      ]],
      ['Payments', [
        'You pay after the work is done, by cash or by the online methods offered in the app.',
        'Online payments are handled by a licensed payment company. StepFix does not store your card or bank details.',
        'A bill for every booking is kept in the app.',
      ]],
      ['For service professionals', [
        'You must verify your identity through DigiLocker before accepting jobs.',
        `StepFix keeps a commission of ${SITE.commissionPct}% of each bill. The rest is your earning.`,
        'You choose when to be online and which jobs to accept. Treat customers and their homes with respect.',
        'Accounts can be paused or closed for fraud, unsafe behaviour or repeated poor ratings.',
      ]],
      ['Fair use', [
        'Give correct details about yourself and the problem.',
        'Do not use the apps for anything unlawful, or to harass professionals, customers or staff.',
        'Do not arrange to pay outside the app in order to avoid the bill shown in the app.',
      ]],
      ['Changes and contact', [
        'We may update these terms. The date at the top shows the latest version.',
        contact,
      ]],
    ]}
  />
);

export const Privacy = () => (
  <Doc
    title="Privacy policy"
    intro={`This page explains what information ${SITE.company} collects through the StepFix and StepFix Partner apps, how it is used, and the choices you have.`}
    blocks={[
      ['What we collect from customers', [
        'Your name, mobile number, and email if you add one.',
        'Addresses you save and the location you pin, so a professional can reach you.',
        'The problem description, answers and photo you give when booking, which are used to write your service report.',
        'Your bookings, bills, ratings and reviews, and messages you exchange with a professional about a booking.',
      ]],
      ['What we collect from service professionals', [
        'Your name, mobile number, photo, the services you offer, vehicle details and payout UPI ID.',
        'Identity details confirmed through DigiLocker: name, date of birth, gender and the last four digits of your Aadhaar. The full Aadhaar number is never stored.',
        'Your location while you are online, so nearby jobs can be offered to you and customers can see you arrive. Location is not collected when you are offline.',
        'Your jobs, earnings, payouts and ratings.',
      ]],
      ['How we use it', [
        'To find a nearby professional and share the service report, address and first name with the one who accepts.',
        'To show the customer the professional\u2019s name, photo, rating and live location during a booking.',
        'To send booking updates and job alerts, and offers only if you have left them switched on.',
        'To keep bills and payment records as the law requires, and to prevent fraud and misuse.',
      ]],
      ['Who we share it with', [
        'The other person in a booking, limited to what they need to complete it. Phone numbers are not shown; chat and calls happen inside the app.',
        'Companies that run parts of the service for us: SMS delivery for sign-in codes, payment processing, maps and routes, push notifications, and the AI service that helps write the service report.',
        'Authorities, when the law requires it.',
        'We do not sell your personal information.',
      ]],
      ['Your choices', [
        'Edit your details and saved addresses any time from Profile.',
        'Switch messages on or off under Notifications.',
        'Delete your account as described on the Delete account page. Your personal details are removed; bills are kept without your name.',
      ]],
      ['Keeping it safe', [
        'Connections to our servers are encrypted.',
        'Sign-in uses a one-time code sent to your mobile number.',
        'Only staff who need it for support or safety can see booking details.',
      ]],
      ['Contact', [contact]],
    ]}
  />
);

export const DeleteAccount = () => (
  <Doc
    title="Delete your account"
    intro="You can delete your StepFix account at any time. This page explains how, and what happens to your information."
    blocks={[
      ['Customers: delete from the app', [
        'Open the StepFix app and go to Profile.',
        'Scroll down and tap Delete account.',
        'Confirm. Your account is deleted straight away and you are signed out.',
      ]],
      ['Service professionals', [
        'Open the StepFix Partner app, go to Profile, then Help, and ask for your account to be deleted.',
        'Any amount owed to you is paid out, and any commission you owe is settled, before the account is closed.',
      ]],
      ['Cannot open the app?', [
        hasSupport() ? `${contact} Send the request from, or mention, the mobile number of the account so we can confirm it is yours.` : 'Contact us through Help in the app from any device signed in with your mobile number.',
      ]],
      ['What is deleted', [
        'Your name, mobile number, email, saved addresses and profile photo.',
        'For professionals: identity details, vehicle details and payout UPI ID.',
      ]],
      ['What is kept', [
        'Bills and payment records, which the law requires us to keep. They are kept without your name.',
        'Ratings you gave, without your name.',
      ]],
    ]}
  />
);
