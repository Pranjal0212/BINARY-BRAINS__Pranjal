import { BrowserProvider, Contract, parseEther } from 'ethers';
import GhostABI from '../abi/GhostProtocol.json';

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";

export const useGhostContract = () => {
  const stakeAndChallenge = async (promptHash: string, amount: string) => {
    // Check if ethereum object is available (e.g., MetaMask is installed)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const provider = new BrowserProvider((window as any).ethereum);
        const signer = await provider.getSigner();
        const contract = new Contract(CONTRACT_ADDRESS, GhostABI, signer);
        
        const tx = await contract.initiateChallenge(promptHash, {
          value: parseEther(amount)
        });
        
        return await tx.wait();
      } catch (error) {
        // Do not use console.error here to prevent Next.js overlay in dev mode
        throw error;
      }
    } else {
        console.warn("Ethereum object not found, simulating success for demo.");
        return new Promise(resolve => setTimeout(resolve, 1000));
    }
  };
  
  return { stakeAndChallenge };
};
