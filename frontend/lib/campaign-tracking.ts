/** These two pages use the main document; every other route keeps its isolated loader. */
export function usesDirectTagManager(pathname: string) {
  return pathname === "/ads/bis-certification" || pathname === "/thank-you";
}

/** Static, server-rendered bootstrap. The container loads independently of consent.
 * Consent defaults precede GTM; PrivacyProvider supplies validated updates later.
 * Published third-party tags must have their own consent checks in GTM. */
export const campaignTagManagerBootstrap = `
(function(w,d){
  if(w.__jrCampaignGtm)return;
  w.__jrCampaignGtm=true;
  w.__jrCampaignMetaAllowed=false;
  w.dataLayer=w.dataLayer||[];
  w.gtag=function(){w.dataLayer.push(arguments);};
  w.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  w.gtag('set',{ads_data_redaction:true,url_passthrough:false});
  // The published PageView tag expects the website's existing Meta base queue.
  if(!w.fbq){
    var pixels={},pageView=false;
    var fbq=function(){
      var command=arguments[0],name=arguments[1];
      if(command==='consent'&&name==='grant'&&!w.__jrCampaignMetaAllowed)return;
      if(command==='init'||/^track/.test(command)){
        if(!w.__jrCampaignMetaAllowed)return;
        if(command==='init'){if(pixels[name])return;pixels[name]=true;}
        if(command==='track'&&name==='PageView'){if(pageView)return;pageView=true;}
      }
      if(fbq.callMethod)fbq.callMethod.apply(fbq,arguments);else fbq.queue.push(Array.from(arguments));
    };
    fbq.queue=[];fbq.push=fbq;fbq.loaded=true;fbq.version='2.0';
    w.fbq=w._fbq=fbq;
  }
  w.fbq('consent','revoke');
  w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  var script=d.createElement('script');
  script.id='campaign-gtm-container';script.async=true;
  script.src='https://www.googletagmanager.com/gtm.js?id=GTM-K938HN3';
  d.head.appendChild(script);
})(window,document);`;
