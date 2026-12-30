#import <AppKit/AppKit.h>
#import <CoreImage/CoreImage.h>
#import <Vision/Vision.h>
// args: in out in out … ; stdout: name W H then x,y,w,h per face (top-left pixels)
int main(int c,char**v){int bad=0;for(int k=1;k+1<c;k+=2){@autoreleasepool{
 NSError*e=nil;VNImageRequestHandler*h=[[VNImageRequestHandler alloc]initWithURL:[NSURL fileURLWithPath:@(v[k])] options:@{}];
 VNGenerateForegroundInstanceMaskRequest*r=[VNGenerateForegroundInstanceMaskRequest new];VNDetectFaceRectanglesRequest*f=[VNDetectFaceRectanglesRequest new];
 if(![h performRequests:@[r,f] error:&e]||!r.results.count){printf("FAIL %s\n",v[k]);bad++;continue;}
 VNInstanceMaskObservation*o=r.results.firstObject;CVPixelBufferRef m=o.instanceMask;CVPixelBufferLockBaseAddress(m,1);
 size_t mw=CVPixelBufferGetWidth(m),mh=CVPixelBufferGetHeight(m),bp=CVPixelBufferGetBytesPerRow(m);uint8_t*p=CVPixelBufferGetBaseAddress(m);
 NSMutableIndexSet*keep=[NSMutableIndexSet new];double big=0;for(VNFaceObservation*q in f.results)big=MAX(big,q.boundingBox.size.height);
 NSMutableArray*faces=[NSMutableArray new];
 for(VNFaceObservation*q in f.results){CGRect b=q.boundingBox;if(b.size.height<big*.45)continue;
  int x=MIN(mw-1,CGRectGetMidX(b)*mw),y=MIN(mh-1,(1-CGRectGetMidY(b))*mh);uint8_t i=p[y*bp+x];if(i){[keep addIndex:i];[faces addObject:q];}}
 CVPixelBufferUnlockBaseAddress(m,1);
 CVPixelBufferRef b=[o generateMaskedImageOfInstances:keep.count?keep:o.allInstances fromRequestHandler:h croppedToInstancesExtent:NO error:&e];
 CIImage*i=[CIImage imageWithCVPixelBuffer:b];CGColorSpaceRef s=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
 [[CIContext context]writePNGRepresentationOfImage:i toURL:[NSURL fileURLWithPath:@(v[k+1])] format:kCIFormatRGBA8 colorSpace:s options:@{} error:&e];
 double W=i.extent.size.width,H=i.extent.size.height;printf("%s %g %g",v[k+1],W,H);
 for(VNFaceObservation*q in faces){CGRect b=q.boundingBox;printf(" %.0f,%.0f,%.0f,%.0f",b.origin.x*W,(1-b.origin.y-b.size.height)*H,b.size.width*W,b.size.height*H);}printf("\n");
}}return bad;}
