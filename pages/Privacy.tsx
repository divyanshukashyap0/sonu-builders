import React from 'react';
import { Link } from 'react-router-dom';
import SEO, { breadcrumbSchema } from '../components/SEO';
import Section from '../components/Section';
import { useCompanyData } from '../hooks/useCompanyData';
import { CANONICAL_DOMAIN } from '../constants';

const Privacy: React.FC = () => {
  const { name, contactInfo } = useCompanyData();

  return (
    <>
      <SEO
        title={`Privacy Policy | ${name}`}
        description={`Read the Privacy Policy for ${name} (styledspaces.in) regarding the collection, use, and disclosure of Personal Information.`}
        canonical={`${CANONICAL_DOMAIN}/privacy-policy`}
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy-policy' },
        ])}
      />
      <div className="pt-24 min-h-screen bg-[#FAF8F5]">
        <Section className="py-16 md:py-20 text-[#171717]">
          <div className="max-w-4xl mx-auto bg-white border border-stone-200/80 p-8 sm:p-10 md:p-16 shadow-sm rounded-xs">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-3 text-[#8C6D23]">
              Legal &amp; Compliance
            </p>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#171717] mb-5">
              Privacy Policy
            </h1>
            <p className="text-sm text-stone-500 mb-10 italic border-l-2 border-[#C5A059] pl-4">
              Effective Date: September 12, 2022
            </p>

            <div className="space-y-10 text-stone-700 leading-relaxed text-sm sm:text-base font-normal">
              <section className="space-y-4">
                <p>
                  Styled Spaces (&ldquo;us&rdquo;, &ldquo;we&rdquo;, or &ldquo;our&rdquo;) operates the{' '}
                  <a
                    href="https://styledspaces.in/"
                    className="text-[#8C6D23] font-medium hover:underline"
                  >
                    Styled Spaces
                  </a>{' '}
                  website (the &ldquo;Service&rdquo;).
                </p>
                <p>
                  This page informs you of our policies regarding the collection, use and disclosure of Personal Information when you use our Service.
                </p>
                <p>
                  We will not use or share your information with anyone except as described in this Privacy Policy.
                </p>
                <p>
                  We use your Personal Information for providing and improving the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, terms used in this Privacy Policy have the same meanings as in our{' '}
                  <Link to="/terms" className="text-[#8C6D23] font-medium hover:underline">
                    Terms and Conditions
                  </Link>
                  , accessible at{' '}
                  <a
                    href="https://styledspaces.in/"
                    className="text-[#8C6D23] font-medium hover:underline"
                  >
                    Styled Spaces
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Information Collection And Use
                </h2>
                <p>
                  While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. Personally identifiable information may include, but is not limited to, your email address, name, phone number, postal address, other information (&ldquo;Personal Information&rdquo;).
                </p>
                <p>
                  We collect this information for the purpose of providing the Service, identifying and communicating with you, responding to your requests/inquiries, servicing your purchase orders, and improving our services.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Log Data
                </h2>
                <p>
                  We may also collect information that your browser sends whenever you visit our Service (&ldquo;Log Data&rdquo;). This Log Data may include information such as your computer&apos;s Internet Protocol (&ldquo;IP&rdquo;) address, browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages and other statistics.
                </p>
                <p>
                  In addition, we may use third party services such as Google Analytics that collect, monitor and analyze this type of information in order to increase our Service&apos;s functionality. These third party service providers have their own privacy policies addressing how they use such information.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Cookies
                </h2>
                <p>
                  Cookies are files with a small amount of data, which may include an anonymous unique identifier. Cookies are sent to your browser from a web site and transferred to your device. We use cookies to collect information in order to improve our services for you.
                </p>
                <p>
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. The Help feature on most browsers provide information on how to accept cookies, disable cookies or to notify you when receiving a new cookie.
                </p>
                <p>
                  If you do not accept cookies, you may not be able to use some features of our Service and we recommend that you leave them turned on.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  DoubleClick Cookie
                </h2>
                <p>
                  Google, as a third party vendor, uses cookies to serve ads on our Service. Google&apos;s use of the DoubleClick cookie enables it and its partners to serve ads to our users based on their visit to our Service or other web sites on the Internet.
                </p>
                <p>
                  You may opt out of the use of the DoubleClick Cookie for interest-based advertising by visiting the Google Ads Settings web page.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Behavioral Remarketing
                </h2>
                <p>
                  Styled Spaces uses remarketing services to advertise on third party web sites to you after you visited our Service. We, and our third party vendors, use cookies to inform, optimize and serve ads based on your past visits to our Service.
                </p>
                <p>
                  Google AdWords remarketing service is provided by Google Inc. You can opt-out of Google Analytics for Display Advertising and customize the Google Display Network ads by visiting the Google Ads Settings page. Google also recommends installing the Google Analytics Opt-out Browser Add-on for your web browser. Google Analytics Opt-out Browser Add-on provides visitors with the ability to prevent their data from being collected and used by Google Analytics. For more information on the privacy practices of Google, please visit the Google Privacy &amp; Terms web page.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Do Not Track Disclosure
                </h2>
                <p>
                  We support Do Not Track (&ldquo;DNT&rdquo;). Do Not Track is a preference you can set in your web browser to inform websites that you do not want to be tracked.
                </p>
                <p>
                  You can enable or disable Do Not Track by visiting the Preferences or Settings page of your web browser.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Service Providers
                </h2>
                <p>
                  We may employ third party companies and individuals to facilitate our Service, to provide the Service on our behalf, to perform Service-related services and/or to assist us in analyzing how our Service is used.
                </p>
                <p>
                  These third parties have access to your Personal Information only to perform specific tasks on our behalf and are obligated not to disclose or use your information for any other purpose.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Communications
                </h2>
                <p>
                  We may use your Personal Information to contact you with newsletters, marketing or promotional materials and other information that may be of interest to you. You may opt out of receiving any, or all, of these communications from us by following the unsubscribe link or instructions provided in any email we send.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Compliance With Laws
                </h2>
                <p>
                  We will disclose your Personal Information where required to do so by law or subpoena or if we believe that such action is necessary to comply with the law and the reasonable requests of law enforcement or to protect the security or integrity of our Service.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Business Transaction
                </h2>
                <p>
                  If Styled Spaces is involved in a merger, acquisition or asset sale, your Personal Information may be transferred as a business asset. In such cases, we will provide notice before your Personal Information is transferred and/or becomes subject to a different Privacy Policy.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Security
                </h2>
                <p>
                  The security of your Personal Information is important to us, and we strive to implement and maintain reasonable, commercially acceptable security procedures and practices appropriate to the nature of the information we store, in order to protect it from unauthorized access, destruction, use, modification, or disclosure.
                </p>
                <p>
                  However, please be aware that no method of transmission over the internet, or method of electronic storage is 100% secure and we are unable to guarantee the absolute security of the Personal Information we have collected from you.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  International Transfer
                </h2>
                <p>
                  Your information, including Personal Information, may be transferred to — and maintained on — computers located outside of your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from your jurisdiction.
                </p>
                <p>
                  If you are located outside India and choose to provide information to us, please note that we transfer the information, including Personal Information, to India and process it there.
                </p>
                <p>
                  Your consent to this Privacy Policy followed by your submission of such information represents your agreement to that transfer.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Links To Other Sites
                </h2>
                <p>
                  Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party&apos;s site. We strongly advise you to review the Privacy Policy of every site you visit.
                </p>
                <p>
                  We have no control over, and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Children&apos;s Privacy
                </h2>
                <p>
                  Only persons aged 13 or older have permission to access our Service. Our Service does not address anyone under the age of 13 (&ldquo;Children&rdquo;).
                </p>
                <p>
                  We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you learn that your Children have provided us with Personal Information, please contact us. If we become aware that we have collected Personal Information from a children under age 13 without verification of parental consent, we take steps to remove that information from our servers.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Changes To This Privacy Policy
                </h2>
                <p>
                  This Privacy Policy is effective as of September 12, 2022 and will remain in effect except with respect to any changes in its provisions in the future, which will be in effect immediately after being posted on this page.
                </p>
                <p>
                  We reserve the right to update or change our Privacy Policy at any time and you should check this Privacy Policy periodically. Your continued use of the Service after we post any modifications to the Privacy Policy on this page will constitute your acknowledgment of the modifications and your consent to abide and be bound by the modified Privacy Policy.
                </p>
                <p>
                  If we make any material changes to this Privacy Policy, we will notify you either through the email address you have provided us, or by placing a prominent notice on our website.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif font-bold text-[#171717] border-b border-stone-200 pb-2">
                  Contact Us
                </h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="space-y-3 text-sm bg-[#FAF8F5] p-6 sm:p-8 rounded-xs border border-stone-200">
                  <p>
                    <strong className="text-[#8C6D23] block mb-1 uppercase text-[11px] tracking-wider">Email</strong>
                    <a href={`mailto:${contactInfo.email}`} className="text-[#171717] hover:text-[#8C6D23] transition-colors font-medium">
                      {contactInfo.email}
                    </a>
                  </p>
                  <p>
                    <strong className="text-[#8C6D23] block mb-1 uppercase text-[11px] tracking-wider">Phone</strong>
                    <a href={`tel:${contactInfo.phone?.replace(/\s/g, '')}`} className="text-[#171717] hover:text-[#8C6D23] transition-colors font-medium">
                      {contactInfo.phone}
                    </a>
                  </p>
                  <p>
                    <strong className="text-[#8C6D23] block mb-1 uppercase text-[11px] tracking-wider">Address</strong>
                    <span className="text-[#171717]">{contactInfo.address}</span>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </Section>
      </div>
    </>
  );
};

export default Privacy;
