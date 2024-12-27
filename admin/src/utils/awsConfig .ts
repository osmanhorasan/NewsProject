interface AwsConfig {
    region: string;
    credentials: {
      accessKeyId: string;
      secretAccessKey: string;
    };
    bucketName: string;
  }
  
  // AWS yapılandırmasını burada tanımlayın
  export const awsConfig: AwsConfig = {
    region: "us-east-1", // AWS bölgesi
    credentials: {
      accessKeyId: "AKIASVQKHWGJTW4A4W65", // AWS Access Key
      secretAccessKey: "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", // AWS Secret Key
    },
    bucketName: "muzayedefiles", // S3 Bucket adı
  };
  